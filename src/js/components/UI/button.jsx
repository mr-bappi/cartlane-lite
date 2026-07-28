import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils.js';

const buttonVariants = cva(
  'cartlane-ui-button cartlane-type-button cartlane-focus-ring',
  {
    variants: {
      variant: {
        primary: 'cartlane-ui-button--primary',
        secondary: 'cartlane-ui-button--secondary',
        outline: 'cartlane-ui-button--outline',
        ghost: 'cartlane-ui-button--ghost',
        danger: 'cartlane-ui-button--danger',
      },
      size: {
        sm: 'cartlane-ui-button--sm',
        md: 'cartlane-ui-button--md',
        lg: 'cartlane-ui-button--lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export function UIButton({ className, variant, size, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
