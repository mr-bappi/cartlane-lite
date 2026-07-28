import { HashRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppRoutes from './router';
import { ADMIN_PAGE_ROUTE_MAP, getAdminPageForRoute, normalizeAppRoute } from './routes';
import { AdminActionProvider } from './adminActions.jsx';
import Layout from '../components/UI/Layout';
import AppErrorBoundary from '../components/UI/AppErrorBoundary';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 10 * 60_000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: 1,
    },
  },
});

function syncHashRouteFromAdminPage() {
  if (typeof window === 'undefined') return;

  const url = new window.URL(window.location.href);
  const page = url.searchParams.get('page');
  const hasExplicitHash = Boolean(window.location.hash && window.location.hash !== '#');
  const currentRoute = normalizeAppRoute(window.location.hash);
  const currentRoutePage = getAdminPageForRoute(currentRoute);

  if (!page) {
    if (currentRoutePage) {
      url.searchParams.set('page', currentRoutePage);
      window.history.replaceState(window.history.state, '', url.toString());
    }
    return;
  }

  const expectedRoute = normalizeAppRoute(ADMIN_PAGE_ROUTE_MAP[page] || '/');

  // When the current hash already points to a known module route, trust it and
  // repair the stale WordPress submenu slug instead of forcing a parent route.
  if (hasExplicitHash) {
    if (currentRoutePage !== page) {
      url.searchParams.set('page', currentRoutePage);
      window.history.replaceState(window.history.state, '', url.toString());
    }
    return;
  }

  if (currentRoute === expectedRoute) {
    return;
  }

  window.location.hash = `#${expectedRoute}`;
}

export default function App() {
  syncHashRouteFromAdminPage();

  return (
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <AdminActionProvider>
          <Layout>
            <AppErrorBoundary>
              <AppRoutes />
            </AppErrorBoundary>
          </Layout>
        </AdminActionProvider>
      </HashRouter>
    </QueryClientProvider>
  );
}
