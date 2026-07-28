import { __, sprintf } from '../../lib/i18n.js';
import { Button, Input } from '../UI/index.jsx';
import { formatNumber } from './utils.js';
import { formatForecastAdjustment } from './revenueForecastConfig.js';

function compactPresetLabel(value) {
  const numeric = Number(value || 0);
  return `${numeric > 0 ? '+' : ''}${formatNumber(numeric, Number.isInteger(numeric) ? 0 : 1)}`;
}

export default function RevenueForecastAssumptionControl({
  lever,
  control,
  value,
  isLoading,
  validation,
  notice,
  onChange,
  onBlur,
}) {
  const helpId = 'cartlane-revenue-forecast-adjustment-help';
  const rangeLabel = sprintf(
    /* translators: 1: minimum allowed adjustment, 2: maximum allowed adjustment, 3: adjustment unit. */
    __('%1$s to %2$s %3$s', 'cartlane'),
    formatNumber(control.min, 0),
    formatNumber(control.max, 0),
    lever.suffix
  );
  const feedback = validation.valid ? notice : validation.message;

  return (
    <div className="cartlane-revenue-forecast__assumption">
      <div className="cartlane-revenue-forecast__field-heading">
        <label htmlFor="cartlane-revenue-forecast-adjustment">{lever.adjustmentLabel}</label>
        <span>{rangeLabel}</span>
      </div>

      <div className="cartlane-revenue-forecast__assumption-row">
        <Input
          id="cartlane-revenue-forecast-adjustment"
          type="number"
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          min={control.min}
          max={control.max}
          step={control.step}
          suffix={lever.suffix}
          disabled={isLoading}
          aria-invalid={!validation.valid}
          aria-describedby={feedback ? helpId : undefined}
        />

        <div
          className="cartlane-revenue-forecast__presets"
          role="group"
          aria-label={__('Quick assumptions', 'cartlane')}
        >
          {lever.presets.map((preset) => (
            <Button
              key={preset}
              variant="ghost"
              size="sm"
              className="cartlane-revenue-forecast__preset"
              aria-label={formatForecastAdjustment(lever, preset)}
              aria-pressed={Number(value) === preset}
              onClick={() => onChange(String(preset))}
              disabled={isLoading}
            >
              {compactPresetLabel(preset)}
            </Button>
          ))}
        </div>
      </div>

      {feedback ? (
        <p
          id={helpId}
          className={`cartlane-revenue-forecast__adjustment-feedback${validation.valid ? '' : ' is-error'}`}
          role={validation.valid ? undefined : 'alert'}
          aria-live={validation.valid ? 'polite' : undefined}
        >
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
