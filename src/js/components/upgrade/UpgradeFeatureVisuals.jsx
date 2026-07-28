import { __ } from '../../lib/i18n.js';

function PreviewCard({ eyebrow, title, copy, tone = 'brand' }) {
  return (
    <div className={`cartlane-upgrade-preview-card is-${tone}`}>
      <span>{eyebrow}</span>
      <strong>{title}</strong>
      <small>{copy}</small>
    </div>
  );
}

function FunnelPreview() {
  return (
    <div className="cartlane-upgrade-preview-flow">
      <div className="cartlane-upgrade-preview-flow__column">
        <PreviewCard eyebrow={__('Primary offer', 'cartlane')} title={__('Premium warranty', 'cartlane')} copy={__('Shown after checkout', 'cartlane')} />
        <span className="cartlane-upgrade-preview-connector" aria-hidden="true" />
        <PreviewCard eyebrow={__('Accepted path', 'cartlane')} title={__('Care bundle', 'cartlane')} copy={__('Add a second relevant offer', 'cartlane')} tone="success" />
      </div>
      <div className="cartlane-upgrade-preview-flow__column">
        <PreviewCard eyebrow={__('Declined path', 'cartlane')} title={__('Lite protection', 'cartlane')} copy={__('A lower-friction fallback', 'cartlane')} tone="warning" />
        <span className="cartlane-upgrade-preview-connector" aria-hidden="true" />
        <PreviewCard eyebrow={__('Complete', 'cartlane')} title={__('Order updated', 'cartlane')} copy={__('Keep WooCommerce connected', 'cartlane')} tone="success" />
      </div>
    </div>
  );
}

function TestingPreview() {
  const variants = [
    { name: __('Variant A', 'cartlane'), label: __('Baseline offer', 'cartlane'), score: '6.4%', bars: ['is-42', 'is-54', 'is-48', 'is-60'] },
    { name: __('Variant B', 'cartlane'), label: __('Focused offer', 'cartlane'), score: '8.9%', bars: ['is-52', 'is-68', 'is-74', 'is-86'], active: true },
  ];

  return (
    <div className="cartlane-upgrade-preview-variants">
      {variants.map((variant) => (
        <article className={`cartlane-upgrade-preview-variant ${variant.active ? 'is-active' : ''}`} key={variant.name}>
          <div>
            <span>{variant.name}</span>
            {variant.active && <em>{__('Leading', 'cartlane')}</em>}
          </div>
          <strong>{variant.label}</strong>
          <p>{variant.score} <span>{__('acceptance', 'cartlane')}</span></p>
          <div className="cartlane-upgrade-preview-bars" aria-hidden="true">
            {variant.bars.map((height) => <i className={height} key={`${variant.name}-${height}`} />)}
          </div>
        </article>
      ))}
    </div>
  );
}

function RecoveryPreview() {
  const steps = [
    { index: '01', title: __('Reminder', 'cartlane'), copy: __('After checkout abandonment', 'cartlane'), tag: __('Email', 'cartlane') },
    { index: '02', title: __('Value check', 'cartlane'), copy: __('Prioritize higher-value carts', 'cartlane'), tag: __('Rule', 'cartlane') },
    { index: '03', title: __('Final follow-up', 'cartlane'), copy: __('Return shoppers to the saved cart', 'cartlane'), tag: __('Restore', 'cartlane') },
  ];

  return (
    <div className="cartlane-upgrade-preview-sequence">
      {steps.map((step) => (
        <article key={step.index}>
          <span>{step.index}</span>
          <div>
            <strong>{step.title}</strong>
            <small>{step.copy}</small>
          </div>
          <em>{step.tag}</em>
        </article>
      ))}
    </div>
  );
}

function AnalyticsPreview() {
  const metrics = [
    { label: __('Funnels', 'cartlane'), value: '$12.4k' },
    { label: __('Recovery', 'cartlane'), value: '$7.9k' },
    { label: __('Tests won', 'cartlane'), value: '6' },
  ];

  return (
    <div className="cartlane-upgrade-preview-analytics">
      <div className="cartlane-upgrade-preview-metrics">
        {metrics.map((metric) => (
          <article key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </div>
      <div className="cartlane-upgrade-preview-chart" aria-hidden="true">
        {['is-38', 'is-52', 'is-46', 'is-66', 'is-78', 'is-90'].map((height) => <i className={height} key={height} />)}
      </div>
    </div>
  );
}

export function UpgradeFeatureVisual({ feature }) {
  return (
    <div className="cartlane-upgrade-feature-visual" aria-label={__('Illustrative product preview', 'cartlane')}>
      <div className="cartlane-upgrade-feature-visual__header">
        <div>
          <span>{feature.visualTitle}</span>
          <small>{feature.path}</small>
        </div>
        <em>{__('Illustrative preview', 'cartlane')}</em>
      </div>
      <div className="cartlane-upgrade-feature-visual__canvas">
        {feature.visual === 'funnel' && <FunnelPreview />}
        {feature.visual === 'testing' && <TestingPreview />}
        {feature.visual === 'recovery' && <RecoveryPreview />}
        {feature.visual === 'analytics' && <AnalyticsPreview />}
      </div>
    </div>
  );
}
