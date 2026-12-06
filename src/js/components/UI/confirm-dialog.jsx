import { UIButton } from './button.jsx';
import {
  UIDialog,
  UIDialogContent,
  UIDialogDescription,
  UIDialogHeader,
  UIDialogTitle,
} from './dialog.jsx';
import { Spinner } from './LoadingSpinner.jsx';
import { __ } from '../../lib/i18n.js';

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  loading = false,
  confirmVariant = 'danger',
}) {
  return (
    <UIDialog open={open} onOpenChange={loading ? undefined : onOpenChange}>
      <UIDialogContent className="max-w-md">
        <UIDialogHeader>
          <UIDialogTitle>{title}</UIDialogTitle>
          {description ? <UIDialogDescription>{description}</UIDialogDescription> : null}
        </UIDialogHeader>
        <div className="flex justify-end gap-2 border-t border-[var(--cartlane-border-subtle)] pt-4">
          <UIButton
            type="button"
            variant="secondary"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel || __('Cancel', 'cartlane')}
          </UIButton>
          <UIButton
            type="button"
            variant={confirmVariant}
            disabled={loading}
            onClick={onConfirm}
          >
            {loading ? <Spinner size={12} /> : null}
            {confirmLabel || __('Confirm', 'cartlane')}
          </UIButton>
        </div>
      </UIDialogContent>
    </UIDialog>
  );
}
