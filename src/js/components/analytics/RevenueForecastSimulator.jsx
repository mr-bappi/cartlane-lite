import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calculator, Info, RotateCcw } from 'lucide-react';
import { api } from '../../api/index.js';
import { __, sprintf } from '../../lib/i18n.js';
import { Badge, Button, Select, Tooltip } from '../UI/index.jsx';
import RevenueForecastAssumptionControl from './RevenueForecastAssumptionControl.jsx';
import { ForecastCollecting, ForecastLoading, ForecastRange } from './RevenueForecastStates.jsx';

import {
  DEFAULT_FORECAST_PERIOD,
  FORECAST_PERIOD_OPTIONS,
  REVENUE_FORECAST_LEVERS,
  buildForecastAdjustments,
  clampForecastAdjustment,
  forecastAdjustmentValidation,
  forecastConfidenceLabel,
  forecastConfidenceVariant,
  forecastEvidenceLabel,
  forecastEventsRoute,
  forecastMethodLabel,
  formatForecastAdjustment,
  formatForecastMetric,
  normalizeForecastPeriod,
} from './revenueForecastConfig.js';

const DEFAULT_FORECAST_CONTROL = Object.freeze({ min: -30, max: 30, step: 0.1 });

export default function RevenueForecastSimulator({ days = DEFAULT_FORECAST_PERIOD }) {
  const [period, setPeriod] = useState(() => normalizeForecastPeriod(days));
  const [activeLever, setActiveLever] = useState(REVENUE_FORECAST_LEVERS[0].key);
  const [draftValue, setDraftValue] = useState('0');
  const [appliedValue, setAppliedValue] = useState(0);
  const [adjustmentNotice, setAdjustmentNotice] = useState('');

  useEffect(() => {
    setPeriod(normalizeForecastPeriod(days));
  }, [days]);

  const lever = useMemo(
    () => REVENUE_FORECAST_LEVERS.find((item) => item.key === activeLever) || REVENUE_FORECAST_LEVERS[0],
    [activeLever]
  );
  const adjustments = useMemo(
    () => buildForecastAdjustments(lever, appliedValue),
    [appliedValue, lever]
  );

  const {
    data,
    error,
    isFetching,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['analytics', 'revenue-forecast', period, activeLever, appliedValue],
    queryFn: () => api.getRevenueForecast({ days: period, ...adjustments, combine: false }),
    staleTime: 2 * 60_000,
    gcTime: 15 * 60_000,
  });

  const scenario = data?.scenarios?.[activeLever];
  const control = useMemo(
    () => data?.controls?.[lever.controlKey] || DEFAULT_FORECAST_CONTROL,
    [data?.controls, lever.controlKey]
  );
  const collecting = scenario?.status === 'collecting';
  const adjustmentValidation = useMemo(
    () => forecastAdjustmentValidation(draftValue, control, lever),
    [control, draftValue, lever]
  );
  const dirty = adjustmentValidation.valid
    && Number(adjustmentValidation.numeric) !== Number(appliedValue || 0);

  const handleLeverChange = (value) => {
    setActiveLever(value);
    setDraftValue('0');
    setAppliedValue(0);
    setAdjustmentNotice('');
  };

  const handleDraftChange = (value) => {
    setDraftValue(value);
    setAdjustmentNotice('');
  };

  const normalizeDraftValue = () => {
    if (adjustmentValidation.valid) return;
    const nextValue = clampForecastAdjustment(draftValue, control);
    setDraftValue(String(nextValue));
    setAdjustmentNotice(sprintf(
      /* translators: %s is the normalized forecast assumption. */
      __('Adjusted to %s, the nearest allowed value.', 'cartlane'),
      formatForecastAdjustment(lever, nextValue)
    ));
  };

  const headerDescription = __('Test one store-specific assumption at a time against observed CartLane evidence.', 'cartlane');

  const applyScenario = () => {
    if (!adjustmentValidation.valid) return;
    const nextValue = clampForecastAdjustment(adjustmentValidation.numeric, control);
    setDraftValue(String(nextValue));
    setAppliedValue(nextValue);
    setAdjustmentNotice('');
  };

  const resetScenario = () => {
    setDraftValue('0');
    setAppliedValue(0);
    setAdjustmentNotice('');
  };

  return (
    <section className="cartlane-revenue-forecast" aria-labelledby="cartlane-revenue-forecast-title">
      <div className="cartlane-revenue-forecast__header">
        <div className="cartlane-revenue-forecast__title">
          <span className="cartlane-revenue-forecast__icon" aria-hidden="true">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="cartlane-revenue-forecast__eyebrow">
              <span className="cartlane-type-label">{__('Scenario planning', 'cartlane')}</span>
              <Tooltip label={headerDescription} className="cartlane-revenue-forecast__tooltip-wrap">
                <button
                  type="button"
                  className="cartlane-revenue-forecast__info"
                  aria-label={__('More information', 'cartlane')}
                >
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </Tooltip>
            </div>
            <h2 id="cartlane-revenue-forecast-title" className="cartlane-type-heading-md">{__('Revenue forecast', 'cartlane')}</h2>
          </div>
        </div>
        <div className="cartlane-revenue-forecast__badges" aria-label={__('Forecast status', 'cartlane')}>
          <Badge variant="info">{__('Independent estimate', 'cartlane')}</Badge>
        </div>
      </div>

      <div className="cartlane-revenue-forecast__policy" aria-label={__('Forecast guardrails', 'cartlane')}>
        <span>{__('One lever at a time', 'cartlane')}</span>
        <span>{__('Observed store data', 'cartlane')}</span>
        <span>{__('Not guaranteed', 'cartlane')}</span>
      </div>

      <div className="cartlane-revenue-forecast__workspace">
        <div className="cartlane-revenue-forecast__controls">
          <Select
            id="cartlane-revenue-forecast-lever"
            label={__('Forecast lever', 'cartlane')}
            value={activeLever}
            onChange={handleLeverChange}
            options={REVENUE_FORECAST_LEVERS.map((item) => ({ value: item.key, label: item.label }))}
          />
          <Select
            id="cartlane-revenue-forecast-period"
            label={__('Evidence period', 'cartlane')}
            value={String(period)}
            onChange={(value) => setPeriod(normalizeForecastPeriod(value))}
            options={FORECAST_PERIOD_OPTIONS}
          />
          <RevenueForecastAssumptionControl
            lever={lever}
            control={control}
            value={draftValue}
            isLoading={isLoading}
            validation={adjustmentValidation}
            notice={adjustmentNotice}
            onChange={handleDraftChange}
            onBlur={normalizeDraftValue}
          />
          <div className="cartlane-revenue-forecast__actions">
            <Button
              variant={collecting || !adjustmentValidation.valid ? 'outline' : 'primary'}
              onClick={applyScenario}
              loading={isFetching}
              disabled={isLoading || collecting || !dirty || !adjustmentValidation.valid}
            >
              {__('Apply scenario', 'cartlane')}
            </Button>
            <Button variant="outline" onClick={resetScenario} disabled={isLoading || Number(draftValue || 0) === 0}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {__('Reset', 'cartlane')}
            </Button>
          </div>
          {collecting && dirty && adjustmentValidation.valid ? (
            <p className="cartlane-revenue-forecast__prepared" aria-live="polite">
              {sprintf(
                /* translators: %s is the merchant's prepared scenario assumption. */
                __('Prepared: %s', 'cartlane'),
                formatForecastAdjustment(lever, draftValue)
              )}
            </p>
          ) : null}
        </div>

        <div className="cartlane-revenue-forecast__results" aria-live="polite">
          {isLoading ? <ForecastLoading /> : null}
          {!isLoading && error ? (
            <div className="cartlane-revenue-forecast__state is-error" role="alert">
              <div>
                <strong>{__('Revenue forecast is temporarily unavailable.', 'cartlane')}</strong>
                <p>{__('The rest of Analytics remains available. Retry when the store connection is stable.', 'cartlane')}</p>
                <Button variant="outline" size="sm" onClick={() => refetch()}>{__('Retry', 'cartlane')}</Button>
              </div>
            </div>
          ) : null}
          {!isLoading && !error && !scenario ? (
            <div className="cartlane-revenue-forecast__state" aria-live="polite">
              <div>
                <strong>{__('Forecast evidence is not available yet.', 'cartlane')}</strong>
                <p>{__('Keep collecting checkout, order, bump, recovery, and validated Pro offer activity, then retry this simulator.', 'cartlane')}</p>
              </div>
            </div>
          ) : null}
          {!isLoading && !error && collecting ? (
            <ForecastCollecting
              lever={lever}
              scenario={scenario}
              days={period}
              onPeriodChange={setPeriod}
            />
          ) : null}
          {!isLoading && !error && scenario && !collecting ? (
            <>
              <div className="cartlane-revenue-forecast__summary">
                <div>
                  <span>{lever.baselineLabel}</span>
                  <strong>{formatForecastMetric(lever, scenario.baseline_value)}</strong>
                </div>
                <div>
                  <span>{__('Assumption', 'cartlane')}</span>
                  <strong>{formatForecastAdjustment(lever, scenario.adjustment)}</strong>
                </div>
                <div>
                  <span>{lever.targetLabel}</span>
                  <strong>{formatForecastMetric(lever, scenario.target_value)}</strong>
                </div>
              </div>

              <div className="cartlane-revenue-forecast__evidence">
                <Badge className="cartlane-revenue-forecast__confidence" variant={forecastConfidenceVariant(scenario.confidence)}>{forecastConfidenceLabel(scenario.confidence)}</Badge>
                <span>{forecastEvidenceLabel(lever, scenario.evidence)}</span>
                <span>{sprintf(
                  /* translators: %s is the selected forecast evidence period in days. */
                  __('Observed over %s days', 'cartlane'),
                  period
                )}</span>
              </div>

              {scenario.estimate ? <ForecastRange estimate={scenario.estimate} /> : null}

              <details className="cartlane-revenue-forecast__method">
                <summary>{__('How this estimate is calculated', 'cartlane')}</summary>
                <p>{forecastMethodLabel(scenario.estimate?.method_code)}</p>
              </details>

              <div className="cartlane-revenue-forecast__links">
                <Link to={scenario.evidence?.action_url || lever.moduleRoute}>
                  {lever.moduleLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link to={forecastEventsRoute(lever, period, scenario.evidence)}>{__('View supporting events', 'cartlane')}</Link>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
