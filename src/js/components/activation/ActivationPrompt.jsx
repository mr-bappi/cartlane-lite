import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api } from '../../api/index.js';
import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';
import { buttonVariants, Icon } from '../UI/index.jsx';

export function ActivationPrompt({
  actionLabel,
  actionTo,
  description,
  icon = 'target',
  onAction,
  promptKey,
  show = true,
  stepKey = '',
  title,
}) {
  const queryClient = useQueryClient();
  const onboardingQuery = useQuery({
    queryKey: ['onboarding'],
    queryFn: api.getOnboarding,
    staleTime: 60_000,
    gcTime: 10 * 60_000,
  });
  const dismissMutation = useMutation({
    mutationFn: () => api.updateOnboarding({ action: 'dismiss_prompt', prompt: promptKey }),
    onSuccess: (data) => queryClient.setQueryData(['onboarding'], data),
  });

  const onboarding = onboardingQuery.data || null;
  const dismissed = Array.isArray(onboarding?.state?.dismissed_prompts)
    && onboarding.state.dismissed_prompts.includes(promptKey);
  const stepComplete = stepKey
    ? Boolean(onboarding?.steps?.find((step) => step.key === stepKey)?.complete)
    : false;
  const visible = show
    && onboarding
    && onboarding.state?.status !== 'complete'
    && !dismissed
    && !stepComplete;

  if (!visible) return null;

  return (
    <aside
      className="cartlane-activation-prompt mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface)] px-4 py-3.5 shadow-sm"
      aria-label={title}
    >
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[color:var(--cartlane-color-border)] bg-[color:var(--cartlane-color-surface-subtle)] text-[color:var(--cartlane-color-primary)]"
        aria-hidden="true"
      >
        <Icon name={icon} size={17} />
      </span>
      <div className="min-w-0 flex-1">
        <strong className="cartlane-type-button block text-[color:var(--cartlane-color-text)]">{title}</strong>
        <p className="cartlane-type-meta-sm mt-0.5 text-[color:var(--cartlane-color-text-muted)]">{description}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {actionTo ? (
          <Link className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))} to={actionTo}>
            {actionLabel}
          </Link>
        ) : (
          <button
            type="button"
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}
            onClick={onAction}
          >
            {actionLabel}
          </button>
        )}
        <button
          type="button"
          className="cartlane-focus-ring flex size-8 items-center justify-center rounded-lg text-[color:var(--cartlane-color-text-muted)] transition-colors hover:bg-[color:var(--cartlane-color-surface-subtle)] hover:text-[color:var(--cartlane-color-text)]"
          onClick={() => dismissMutation.mutate()}
          disabled={dismissMutation.isPending}
          aria-label={__('Dismiss setup suggestion', 'cartlane')}
        >
          <Icon name="x" size={15} />
        </button>
      </div>
    </aside>
  );
}
