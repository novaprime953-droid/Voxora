import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { ProtectedRoute } from '../components/ProtectedRoute';

// All roles in hierarchy order
const ALL_STAFF = ['owner', 'manager', 'super-admin', 'admin', 'bd', 'agency', 'host', 'coins-seller', 'moderator', 'senior-moderator', 'event-director', 'finance-manager', 'data-analyst', 'marketing-manager', 'content-reviewer', 'security-officer', 'customer-support', 'host-manager', 'agency-manager', 'agency-director'];
const UPPER_MGMT = ['owner', 'manager', 'super-admin'];
const ADMIN_PLUS = ['owner', 'manager', 'super-admin', 'admin'];
const FINANCE_ROLES = ['owner', 'manager', 'super-admin', 'finance-manager', 'coins-seller'];
const CONTENT_ROLES = ['owner', 'manager', 'super-admin', 'admin', 'content-reviewer', 'marketing-manager'];
const AGENCY_ROLES = ['owner', 'manager', 'super-admin', 'bd', 'agency', 'agency-director', 'agency-manager'];

const protectedRoutes: Record<string, string[]> = {
  '/dashboard': ALL_STAFF,
  '/owner': ['owner'],
  '/manager': ['owner', 'manager'],
  '/super-admin': ['owner', 'super-admin'],
  '/admin': ADMIN_PLUS,
  '/bd': ['owner', 'manager', 'super-admin', 'bd'],
  '/agency': AGENCY_ROLES,
  '/host': ['owner', 'manager', 'super-admin', 'admin', 'host', 'host-manager'],
  '/hosts': ADMIN_PLUS,
  '/coins-seller': ['owner', 'manager', 'super-admin', 'admin', 'coins-seller'],
  '/users': ADMIN_PLUS,
  '/rooms': [...ADMIN_PLUS, 'host', 'moderator', 'senior-moderator'],
  '/family': AGENCY_ROLES,
  '/events': [...ADMIN_PLUS, 'event-director', 'marketing-manager'],
  '/gift-store': ['owner', 'manager', 'super-admin', 'admin', 'bd'],
  '/store': ['owner', 'manager', 'super-admin', 'admin', 'coins-seller'],
  '/vip': ADMIN_PLUS,
  '/wallet': FINANCE_ROLES,
  '/notifications': [...ADMIN_PLUS, 'marketing-manager'],
  '/reports': [...ADMIN_PLUS, 'moderator', 'senior-moderator', 'security-officer'],
  '/banners': CONTENT_ROLES,
  '/ranking': ADMIN_PLUS,
  '/tasks': ALL_STAFF,
  '/settings': ['owner', 'super-admin'],
  '/search': ALL_STAFF,
  '/profile': ALL_STAFF,
  '/analytics': UPPER_MGMT,
  '/live': ADMIN_PLUS,
};

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const allowedRoles = protectedRoutes[router.pathname];
  const isPublic = ['/', '/login', '/about', '/terms', '/unauthorized', '/maintenance', '/404', '/500'].includes(router.pathname);

  return (
    <>
      {allowedRoles ? (
        <ProtectedRoute allowedRoles={allowedRoles}>
          <Component {...pageProps} />
        </ProtectedRoute>
      ) : (
        <Component {...pageProps} />
      )}
    </>
  );
}
