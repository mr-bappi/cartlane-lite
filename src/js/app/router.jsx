import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Spinner } from '../components/UI/index.jsx';
import { ProAdminRoute } from './proExtensions.jsx';
import { __ } from '../lib/i18n.js';

const Dashboard = lazy(() => import(/* webpackChunkName: "route-dashboard" */ '../components/Dashboard'));
const SideCartEditor = lazy(() => import(/* webpackChunkName: "route-side-cart" */ '../components/SideCartEditor'));
const CheckoutEditor = lazy(() => import(/* webpackChunkName: "route-checkout" */ '../components/CheckoutEditor'));
const OrderBumpManager = lazy(() => import(/* webpackChunkName: "route-order-bumps" */ '../components/OrderBumpManager'));
const AbandonedCart = lazy(() => import(/* webpackChunkName: "route-abandoned-cart" */ '../components/AbandonedCartEditor'));
const Analytics = lazy(() => import(/* webpackChunkName: "route-analytics" */ '../components/Analytics'));
const AnalyticsEventsPage = lazy(() => import(/* webpackChunkName: "route-analytics-events" */ '../components/analytics/AnalyticsEventsPage.jsx'));
const Settings = lazy(() => import(/* webpackChunkName: "route-settings" */ '../components/Settings'));
const Integrations = lazy(() => import(/* webpackChunkName: "route-integrations" */ '../components/Integrations'));
const UpgradePage = lazy(() => import(/* webpackChunkName: "route-upgrade" */ '../components/UpgradePage'));

function RouteFallback() {
  return (
    <div className="flex justify-center p-16">
      <Spinner />
    </div>
  );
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
        <Route path="/side-cart" element={<SideCartEditor />} />
        <Route path="/checkout" element={<CheckoutEditor />} />
        <Route path="/order-bumps" element={<OrderBumpManager />} />
        <Route path="/order-bumps/:id" element={<OrderBumpManager />} />
        <Route path="/abandoned-cart" element={<AbandonedCart />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/analytics/events" element={<AnalyticsEventsPage />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/funnels" element={<ProRoute routeKey="funnels" feature="funnels" title={__('Funnels', 'cartlane')} description={__('Build checkout and post-purchase customer journeys.', 'cartlane')} />} />
        <Route path="/funnels/:id" element={<ProRoute routeKey="funnelBuilder" feature="funnel_builder" title={__('Funnel Builder', 'cartlane')} description={__('Design and publish conversion flows.', 'cartlane')} />} />
        <Route path="/upsells" element={<ProRoute routeKey="upsells" feature="upsells" title={__('Upsells', 'cartlane')} description={__('Create post-purchase offers and revenue flows.', 'cartlane')} />} />
        <Route path="/recommendations" element={<ProRoute routeKey="recommendations" feature="smart_offers" title={__('Smart Offers', 'cartlane')} description={__('Create targeted product recommendation campaigns.', 'cartlane')} />} />
        <Route path="/ab-tests" element={<ProRoute routeKey="abTests" feature="ab_tests" title={__('A/B Tests', 'cartlane')} description={__('Compare offer variants with deterministic experiments.', 'cartlane')} />} />
        <Route path="/pricing" element={<ProRoute routeKey="pricing" feature="pricing" title={__('Pricing', 'cartlane')} description={__('Build dynamic pricing and discount campaigns.', 'cartlane')} />} />
        <Route path="/pro-license" element={<ProRoute routeKey="license" feature="pro" title={__('License', 'cartlane')} description={__('Activate and manage CartLane Pro.', 'cartlane')} />} />
        <Route path="/upgrade" element={<UpgradePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
