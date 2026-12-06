import {
  BadgePercent,
  BarChart3,
  Gift,
  Tags,
  Users,
} from 'lucide-react';
import { __ } from '../../lib/i18n.js';

export const EMPTY_FORM = {
  id: null,
  title: '',
  status: 'draft',
  ruleType: 'percentage',
  discountType: 'percentage',
  discountValue: '10',
  priority: '10',
  conditions: {
    scope: 'all_products',
    productIds: '',
    categoryIds: '',
    minQuantity: '',
    minSubtotal: '',
    customerRoles: '',
  },
  actions: {
    buyQuantity: '',
    getQuantity: '',
    applyTo: 'matching_items',
  },
  scheduleSettings: {
    startsAt: '',
    endsAt: '',
  },
  usageLimits: {
    maxUses: '',
    perCustomer: '',
  },
};

export const STATUS_OPTIONS = [
  { value: 'draft', label: __('Draft', 'cartlane') },
  { value: 'active', label: __('Active', 'cartlane') },
  { value: 'archived', label: __('Archived', 'cartlane') },
];

export const STATUS_FILTER_OPTIONS = [
  { value: '', label: __('All statuses', 'cartlane') },
  ...STATUS_OPTIONS,
];

export const RULE_OPTIONS = [
  { value: 'percentage', label: __('Percentage discount', 'cartlane'), shortLabel: __('Percentage', 'cartlane'), icon: BadgePercent },
  { value: 'fixed', label: __('Fixed discount', 'cartlane'), shortLabel: __('Fixed', 'cartlane'), icon: Tags },
  { value: 'bogo', label: __('BOGO', 'cartlane'), shortLabel: __('BOGO', 'cartlane'), icon: Gift },
  { value: 'role_based', label: __('Role based', 'cartlane'), shortLabel: __('Role based', 'cartlane'), icon: Users },
  { value: 'quantity_tier', label: __('Quantity tier', 'cartlane'), shortLabel: __('Quantity tier', 'cartlane'), icon: BarChart3 },
];

export const RULE_FILTER_OPTIONS = [
  { value: '', label: __('All rule types', 'cartlane') },
  ...RULE_OPTIONS,
];

export const DISCOUNT_OPTIONS = [
  { value: 'percentage', label: __('Percentage', 'cartlane') },
  { value: 'fixed', label: __('Fixed amount', 'cartlane') },
  { value: 'free', label: __('Free item', 'cartlane') },
];

export const SCOPE_OPTIONS = [
  { value: 'all_products', label: __('All products', 'cartlane') },
  { value: 'product_ids', label: __('Product IDs', 'cartlane') },
  { value: 'category_ids', label: __('Category IDs', 'cartlane') },
];
