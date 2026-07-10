import { useEffect } from 'react';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import { useAuth } from '../lib/useAuth';
import { useUserRole } from '../lib/useUserRole';

const OWNER_EMAIL = 'novaprime953@gmail.com';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: string[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { role, loading: roleLoading } = useUserRole(user ?? null);

  const isOwner = user?.email?.toLowerCase() === OWNER_EMAIL.toLowerCase();
  const isRestricted = allowedRoles && allowedRoles.length > 0;
  // Owner bypasses all restrictions
  const isAuthorized = isOwner || !isRestricted || (!!role && allowedRoles?.includes(role));

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
      return;
    }
    // Only redirect to unauthorized if: not owner, role loaded, and not authorized
    if (!loading && user && !isOwner && !roleLoading && isRestricted && role && !allowedRoles?.includes(role)) {
      router.replace('/unauthorized');
    }
  }, [allowedRoles, loading, role, roleLoading, router, user, isRestricted, isOwner]);

  if (loading || (!isOwner && roleLoading)) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ background: '#070b17' }}>
        <div
          className="rounded-4xl border border-white/8 px-10 py-12 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(244,196,48,0.06) 0%, rgba(255,255,255,0.02) 100%)' }}
        >
          <div
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-3xl text-2xl font-bold text-slate-950"
            style={{ background: 'linear-gradient(135deg, #f4c430 0%, #c9a227 100%)' }}
          >
            V
          </div>
          <p className="text-lg font-semibold text-white">Verifying access…</p>
          <p className="mt-1 text-sm text-slate-500">Checking your session and permissions.</p>
        </div>
      </div>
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
