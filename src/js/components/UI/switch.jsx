import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cn } from '../../lib/utils.js';

export function UISwitch({ className, ...props }) {
  return (
    <SwitchPrimitive.Root
      className={cn('cartlane-switch', className)}
      {...props}
    >
      <SwitchPrimitive.Thumb className="cartlane-switch__thumb" />
    </SwitchPrimitive.Root>
  );
}
