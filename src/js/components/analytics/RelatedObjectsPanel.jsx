import { ExternalLink, Layers3, Package, Route, ShoppingBag, Tag, UserRound } from 'lucide-react';
import { __ } from '../../lib/i18n.js';

export function RelatedObjectsPanel({ objects, compact = false }) {
  const items = Array.isArray(objects?.items) ? objects.items : [];
  if (!items.length) return null;

  return (
    <section className="cartlane-analytics-investigation-block" aria-labelledby={compact ? undefined : "cartlaneRelatedObjectsTitle"}>
      {!compact ? <div className="cartlane-analytics-investigation-block__title">
        <Layers3 className="h-4 w-4" aria-hidden="true" />
        <h3 id="cartlaneRelatedObjectsTitle">{__('Related objects', 'cartlane')}</h3>
      </div> : null}
      <ul className="cartlane-analytics-related-objects" aria-label={__('Related investigation records', 'cartlane')}>
        {items.map((item) => <RelatedObject key={item.key} item={item} />)}
      </ul>
    </section>
  );
}

function RelatedObject({ item }) {
  const Icon = objectIcon(item.type);
  const content = (
    <>
      <span className="cartlane-analytics-related-objects__icon"><Icon className="h-4 w-4" aria-hidden="true" /></span>
      <span><strong>{item.label || objectTypeLabel(item.type)}</strong><small>{item.secondary || objectTypeLabel(item.type)}</small></span>
      {item.url ? <ExternalLink className="h-4 w-4" aria-hidden="true" /> : null}
    </>
  );

  return <li>{item.url ? <a href={item.url}>{content}</a> : <div>{content}</div>}</li>;
}

function objectIcon(type) {
  return ({
    order: ShoppingBag,
    customer: UserRound,
    product: Package,
    funnel: Route,
    order_bump: Tag,
    upsell: Tag,
    recommendation: Tag
  })[type] || Layers3;
}

function objectTypeLabel(type) {
  return ({
    order: __('Order', 'cartlane'),
    customer: __('Customer', 'cartlane'),
    product: __('Product', 'cartlane'),
    funnel: __('Funnel', 'cartlane'),
    order_bump: __('Order bump', 'cartlane'),
    upsell: __('Upsell', 'cartlane'),
    recommendation: __('Recommendation', 'cartlane')
  })[type] || __('Related record', 'cartlane');
}

export const relatedObjectsInternals = { objectTypeLabel };
