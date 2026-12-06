import { __ } from '../../lib/i18n.js';
import { cn } from '../../lib/utils.js';

export function PreviewDeviceFrame({
  ariaLabel,
  baseLabel,
  children,
  className,
  label = __('Live preview', 'cartlane'),
}) {
  return (
    <aside className={cn('cartlane-preview-device-frame', className)} aria-label={ariaLabel}>
      {label && <div className="cartlane-preview-device-frame__label cartlane-type-label">{label}</div>}
      <div className="cartlane-preview-device-frame__device">
        <div className="cartlane-preview-device-frame__notch" aria-hidden="true" />
        <div className="cartlane-preview-device-frame__screen">
          {children}
        </div>
      </div>
      {baseLabel && (
        <div className="cartlane-preview-device-frame__base cartlane-type-label">
          <span aria-hidden="true" />
          {baseLabel}
        </div>
      )}
    </aside>
  );
}
