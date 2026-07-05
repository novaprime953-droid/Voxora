import { useEffect } from 'react';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import { useAuth } from '../lib/useAuth';
import { useUserRole } from '../lib/useUserRole';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: string[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { role, loading: roleLoading } = useUserRole(user);
  const isRestricted = allowedRoles && allowedRoles.length > 0;
  const isAuthorized = !isRestricted || (!!role && allowedRoles?.includes(role));

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
      return;
    }

    if (!loading && user && !roleLoading && isRestricted && role && !allowedRoles?.includes(role)) {
      router.replace('/unauthorized');
    }
  }, [allowedRoles, loading, role, roleLoading, router, user, isRestricted]);

  if (loading || roleLoading) {
    return (
      <main className="min-h-screen bg-voxora-midnight text-white">
        <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 px-8 py-10 text-center shadow-premium">
            <p className="text-xl font-semibold">Checking access...</p>
            <p className="mt-2 text-slate-400">Verifying your session and permissions.</p>
          </div>
        </div>
      </main>
    );
  }

  if (isRestricted && !isAuthorized) {
    return null;
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}
