import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../api/index.js';
import { Alert, Button, Icon, LoadingSpinner } from './UI/index.jsx';
import { __ } from '../lib/i18n.js';
import { OnboardingProgress } from './onboarding/OnboardingProgress.jsx';
import { StoreReadinessPanel } from './onboarding/StoreReadinessPanel.jsx';
import { EssentialsPanel } from './onboarding/EssentialsPanel.jsx';
import { TestFlowPanel } from './onboarding/TestFlowPanel.jsx';
import { GoLivePanel } from './onboarding/GoLivePanel.jsx';
import { OrderBumpQuickSetupDrawer } from './onboarding/OrderBumpQuickSetupDrawer.jsx';
import { OnboardingCompletionHub } from './onboarding/OnboardingCompletionHub.jsx';
import '../../css/routes/onboarding.css';

const STEP_KEYS = ['store_check', 'essentials', 'test_flow', 'go_live'];

export default function Onboarding() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryClient = useQueryClient();
  const onboardingQuery = useQuery({
    queryKey: ['onboarding'],
    queryFn: api.getOnboarding,
    staleTime: 15_000,
    gcTime: 5 * 60_000,
    refetchInterval: (query) => query.state.data?.test_flow?.session?.status === 'active' ? 5_000 : false,
    refetchIntervalInBackground: false,
  });
  const [activeStep, setActiveStep] = useState('store_check');
  const [notice, setNotice] = useState(null);
  const [orderBumpQuickSetupOpen, setOrderBumpQuickSetupOpen] = useState(false);
  const reviewMode = searchParams.get('review') === '1';

  const onboarding = onboardingQuery.data || null;
  const steps = Array.isArray(onboarding?.steps) ? onboarding.steps : [];
  const activeIndex = Math.max(0, STEP_KEYS.indexOf(activeStep));
  const activeStepData = steps.find((step) => step.key === activeStep) || steps[activeIndex] || null;

  useEffect(() => {
    if (!onboarding) return;
    const requestedStep = searchParams.get('step');
    const persistedStep = onboarding.state?.current_step;
    const nextStep = onboarding.next_step?.key;
    const resolved = STEP_KEYS.includes(requestedStep)
      ? requestedStep
      : (STEP_KEYS.includes(persistedStep)
        ? persistedStep
        : (STEP_KEYS.includes(nextStep) ? nextStep : 'store_check'));
    setActiveStep(resolved);
  }, [onboarding, searchParams]);

  const mutation = useMutation({
    mutationFn: (payload) => api.updateOnboarding(payload),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(['onboarding'], data);
      queryClient.setQueriesData(
        { queryKey: ['dashboard', 'overview'] },
        (current) => current ? { ...current, activation_journey: data } : current
      );
      setNotice({
        type: 'success',
        message: successMessage(variables.action),
      });
    },
    onError: (error) => {
      setNotice({
        type: 'error',
        message: error?.message || __('CartLane could not update the setup journey.', 'cartlane'),
      });
    },
  });

  const canGoBack = activeIndex > 0;
  const canContinue = Boolean(activeStepData?.complete) || activeStep === 'essentials';
  const isLastStep = activeStep === 'go_live';
  const requiredMilestonesComplete = steps
    .filter((step) => step.key !== 'go_live')
    .every((step) => step.complete);

  function selectStep(stepKey) {
    if (!STEP_KEYS.includes(stepKey)) return;
    setNotice(null);
    setActiveStep(stepKey);
    const nextSearchParams = { step: stepKey };
    if (reviewMode) {
      nextSearchParams.review = '1';
    }
    setSearchParams(nextSearchParams, { replace: true });
    if (!reviewMode) {
      mutation.mutate({ action: 'set_step', step: stepKey });
    }
  }

  function moveStep(direction) {
    const nextIndex = activeIndex + direction;
    const stepKey = STEP_KEYS[nextIndex];
    if (stepKey) selectStep(stepKey);
  }

  async function refreshOnboarding() {
    setNotice(null);
    await queryClient.invalidateQueries({ queryKey: ['onboarding'] });
    await onboardingQuery.refetch();
  }

  function skipForNow() {
    if (reviewMode) {
      setSearchParams({ view: 'complete' }, { replace: true });
      return;
    }

    mutation.mutate(
      { action: 'skip' },
      { onSuccess: () => navigate('/') }
    );
  }

  function completeSetup() {
    mutation.mutate({ action: 'complete' });
  }

  function handleOrderBumpCreated(createdBump) {
    setOrderBumpQuickSetupOpen(false);
    navigate(`/order-bumps/${createdBump.id}`);
  }

  if (onboardingQuery.isLoading && !onboarding) {
    return (
      <div className="cartlane-onboarding-loading" role="status">
        <LoadingSpinner />
        <span>{__('Preparing your CartLane setup…', 'cartlane')}</span>
      </div>
    );
  }

  if (onboardingQuery.isError && !onboarding) {
    return (
      <div className="cartlane-onboarding-error" role="alert">
        <Alert type="error">{onboardingQuery.error?.message || __('CartLane could not load the setup journey.', 'cartlane')}</Alert>
        <Button variant="outline" onClick={() => onboardingQuery.refetch()}>
          {__('Try again', 'cartlane')}
        </Button>
      </div>
    );
  }

  if (onboarding?.state?.status === 'complete' && !reviewMode) {
    return (
      <OnboardingCompletionHub onboarding={onboarding} />
    );
  }

  return (
    <div className="cartlane-ac-token-scope cartlane-onboarding-page">
      <section className="cartlane-onboarding-shell" aria-labelledby="cartlane-onboarding-title">
        <header className="cartlane-onboarding-header">
          <div className="cartlane-onboarding-header__title">
            <span className="cartlane-onboarding-header__icon" aria-hidden="true">
              <Icon name="bolt" size={17} />
            </span>
            <h1 id="cartlane-onboarding-title" className="cartlane-type-heading-md">
              {__('Get your Side Cart live', 'cartlane')}
            </h1>
          </div>
          <div className="cartlane-onboarding-header__progress" aria-label={__('Current setup step', 'cartlane')}>
            <strong className="cartlane-type-data-md">
              {formatStepPosition(activeIndex, onboarding?.progress?.total)}
            </strong>
            <small className="cartlane-type-meta-xs">
              {formatCompleted(onboarding?.progress?.completed)}
            </small>
          </div>
        </header>

        <OnboardingProgress
          activeStep={activeStep}
          steps={steps}
          onSelect={selectStep}
          disabled={mutation.isPending}
        />

        <div className="cartlane-onboarding-workspace cartlane-scrollbar">
          {notice ? (
            <div className="cartlane-onboarding-notice" aria-live="polite">
              <Alert type={notice.type}>{notice.message}</Alert>
            </div>
          ) : null}

          <div className="cartlane-onboarding-stage">
            <OnboardingStepContent
              activeStep={activeStep}
              onboarding={onboarding}
              mutation={mutation}
              refreshOnboarding={refreshOnboarding}
              refreshing={onboardingQuery.isFetching}
              onCreateOrderBump={() => setOrderBumpQuickSetupOpen(true)}
            />
          </div>
        </div>

        <footer className="cartlane-onboarding-actions">
          <button
            type="button"
            className="cartlane-onboarding-skip cartlane-type-button cartlane-focus-ring"
            onClick={skipForNow}
            disabled={mutation.isPending}
          >
            {reviewMode ? __('Back to summary', 'cartlane') : __('Skip for now', 'cartlane')}
          </button>

          <div className="cartlane-onboarding-actions__primary">
            {canGoBack ? (
              <Button variant="outline" onClick={() => moveStep(-1)} disabled={mutation.isPending}>
                {__('Back', 'cartlane')}
              </Button>
            ) : null}

            {isLastStep ? (
              reviewMode ? (
                <Button onClick={() => setSearchParams({ view: 'complete' }, { replace: true })}>
                  {__('Return to summary', 'cartlane')}
                </Button>
              ) : (
                <Button
                  onClick={completeSetup}
                  loading={mutation.isPending}
                  disabled={!requiredMilestonesComplete}
                >
                  {__('Finish setup', 'cartlane')}
                </Button>
              )
            ) : (
              <Button
                onClick={() => moveStep(1)}
                disabled={!canContinue || mutation.isPending}
              >
                {__('Save and continue', 'cartlane')}
              </Button>
            )}
          </div>
        </footer>
      </section>

      <OrderBumpQuickSetupDrawer
        open={orderBumpQuickSetupOpen}
        onOpenChange={setOrderBumpQuickSetupOpen}
        onCreated={handleOrderBumpCreated}
      />
    </div>
  );
}

function OnboardingStepContent({
  activeStep,
  onboarding,
  mutation,
  refreshOnboarding,
  refreshing,
  onCreateOrderBump,
}) {
  if (activeStep === 'essentials') {
    return (
      <EssentialsPanel
        essentials={onboarding?.essentials}
        onApplyRecommended={() => mutation.mutate({ action: 'apply_recommended' })}
        onCreateOrderBump={onCreateOrderBump}
        applying={mutation.isPending}
      />
    );
  }

  if (activeStep === 'test_flow') {
    return (
      <TestFlowPanel
        testFlow={onboarding?.test_flow}
        onRefresh={refreshOnboarding}
        refreshing={refreshing}
        onStartSession={() => mutation.mutate({ action: 'start_test_session' })}
        onEndSession={() => mutation.mutate({ action: 'end_test_session' })}
        mutating={mutation.isPending}
      />
    );
  }

  if (activeStep === 'go_live') {
    return <GoLivePanel summary={onboarding?.summary} ready={onboarding?.steps?.slice(0, 3).every((step) => step.complete)} />;
  }

  return (
    <StoreReadinessPanel
      readiness={onboarding?.readiness}
      settingsUrl={onboarding?.links?.woocommerce_settings}
      onRefresh={refreshOnboarding}
      refreshing={refreshing}
    />
  );
}

function formatStepPosition(activeIndex, total) {
  const safeTotal = Number.isFinite(Number(total)) ? Number(total) : 4;
  return `${activeIndex + 1} / ${safeTotal}`;
}

function formatCompleted(completed) {
  const safeCompleted = Number.isFinite(Number(completed)) ? Number(completed) : 0;
  return __('%d completed', 'cartlane').replace('%d', String(safeCompleted));
}

function successMessage(action) {
  if (action === 'apply_recommended') {
    return __('Recommended CartLane settings were applied.', 'cartlane');
  }
  if (action === 'start_test_session') {
    return __('Storefront test session started.', 'cartlane');
  }
  if (action === 'end_test_session') {
    return __('Storefront test session ended.', 'cartlane');
  }
  if (action === 'complete') {
    return __('CartLane setup is complete.', 'cartlane');
  }
  return __('Setup progress saved.', 'cartlane');
}
