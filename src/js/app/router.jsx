import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProAdminRoute } from './proExtensions.jsx';
import { __ } from '../lib/i18n.js';

const Dashboard = lazy(() => import(/* webpackChunkName: "route-dashboard" */ '../components/Dashboard.jsx'));
const Orders = lazy(() => import(/* webpackChunkName: "route-orders" */ '../components/Orders.jsx'));
const SideCartEditor = lazy(() => import(/* webpackChunkName: "route-side-cart" */ '../components/SideCartEditor.jsx'));
const CheckoutEditor = lazy(() => import(/* webpackChunkName: "route-checkout" */ '../components/CheckoutEditor.jsx'));
const OrderBumpManager = lazy(() => import(/* webpackChunkName: "route-order-bumps" */ '../components/OrderBumpManager.jsx'));
const AbandonedCart = lazy(() => import(/* webpackChunkName: "route-abandoned-cart" */ '../components/AbandonedCartEditor.jsx'));
const Analytics = lazy(() => import(/* webpackChunkName: "route-analytics" */ '../components/Analytics.jsx'));
const AnalyticsEventsPage = lazy(() => import(/* webpackChunkName: "route-analytics-events" */ '../components/analytics/events/EventsPage.jsx'));
const Settings = lazy(() => import(/* webpackChunkName: "route-settings" */ '../components/Settings.jsx'));
const Integrations = lazy(() => import(/* webpackChunkName: "route-integrations" */ '../components/Integrations.jsx'));
const SmartOffers = lazy(() => import(/* webpackChunkName: "route-smart-offers" */ '../components/SmartOffers.jsx'));
const Pricing = lazy(() => import(/* webpackChunkName: "route-pricing" */ '../components/Pricing.jsx'));
const Funnels = lazy(() => import(/* webpackChunkName: "route-funnels" */ '../components/Funnels.jsx'));
const UpgradePage = lazy(() => import(/* webpackChunkName: "route-upgrade" */ '../components/UpgradePage.jsx'));
const Onboarding = lazy(() => import(/* webpackChunkName: "route-onboarding" */ '../components/Onboarding.jsx'));

function RouteFallback() {
  return <div className="cartlane-route-fallback" aria-hidden="true" />;
}

function ProRoute(props) {
  return <ProAdminRoute {...props} />;
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/side-cart" element={<SideCartEditor />} />
        <Route path="/checkout" element={<CheckoutEditor />} />
        <Route path="/order-bumps" element={<OrderBumpManager />} />
        <Route path="/order-bumps/:id" element={<OrderBumpManager />} />
        <Route path="/abandoned-cart" element={<AbandonedCart />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/analytics/events" element={<AnalyticsEventsPage />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/funnels" element={<Funnels />} />
        <Route path="/funnels/:id" element={<Funnels />} />
        <Route path="/upsells" element={<ProRoute routeKey="upsells" feature="upsells" title={__('Upsells', 'cartlane')} description={__('Create post-purchase offers and revenue flows.', 'cartlane')} />} />
        <Route path="/recommendations" element={<SmartOffers />} />
        <Route path="/ab-tests" element={<ProRoute routeKey="abTests" feature="ab_tests" title={__('A/B Tests', 'cartlane')} description={__('Compare offer variants with deterministic experiments.', 'cartlane')} />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/upgrade" element={<UpgradePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
