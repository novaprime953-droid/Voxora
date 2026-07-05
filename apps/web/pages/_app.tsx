import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { Topbar } from '../components/Topbar';
import { ProtectedRoute } from '../components/ProtectedRoute';

const protectedRoutes: Record<string, string[]> = {
  '/dashboard': ['owner', 'manager', 'super-admin', 'admin', 'bd', 'agency', 'host', 'coins-seller'],
  '/owner': ['owner'],
  '/manager': ['manager', 'super-admin', 'owner'],
  '/super-admin': ['super-admin', 'owner'],
  '/admin': ['admin', 'super-admin', 'owner'],
  '/bd': ['bd', 'manager', 'super-admin', 'owner'],
  '/agency': ['agency', 'bd', 'manager', 'super-admin', 'owner'],
  '/host': ['host', 'admin', 'super-admin', 'owner'],
  '/coins-seller': ['coins-seller', 'admin', 'super-admin', 'owner'],
  '/users': ['admin', 'super-admin', 'owner', 'manager'],
  '/rooms': ['admin', 'super-admin', 'owner', 'manager', 'host'],
  '/hosts': ['admin', 'super-admin', 'owner', 'manager'],
  '/family': ['agency', 'owner', 'super-admin'],
  '/events': ['admin', 'manager', 'super-admin', 'owner'],
  '/gift-store': ['admin', 'bd', 'super-admin', 'owner'],
  '/store': ['coins-seller', 'admin', 'super-admin', 'owner'],
  '/vip': ['admin', 'super-admin', 'owner'],
  '/notifications': ['admin', 'manager', 'super-admin', 'owner'],
  '/reports': ['admin', 'super-admin', 'owner'],
  '/settings': ['owner', 'super-admin'],
  '/banners': ['admin', 'super-admin', 'owner'],
};

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const allowedRoles = protectedRoutes[router.pathname];
  const hideTopbar = router.pathname === '/login';

  return (
    <>
      {!hideTopbar && <Topbar />}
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
