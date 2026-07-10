import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { supabase } from './supabase';

// Hardcoded owner override — if Firebase UID or email matches, always return 'owner'
// This ensures the owner can never be locked out even if Supabase is misconfigured
const OWNER_EMAIL = 'novaprime953@gmail.com';

export function useUserRole(user: User | null) {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setRole(null);
      setLoading(false);
      return;
    }

    // Owner hardcoded bypass
    if (user.email?.toLowerCase() === OWNER_EMAIL.toLowerCase()) {
      setRole('owner');
      setLoading(false);
      return;
    }

    async function fetchRole() {
      try {
        // Try by id (Firebase UID = profiles.id)
        const { data: byId } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user!.uid)
          .maybeSingle();

        if (byId?.role) {
          setRole((byId.role as string).toLowerCase());
          setLoading(false);
          return;
        }

        // Try by email column if it exists
        const { data: byEmail } = await supabase
          .from('profiles')
          .select('role')
          .eq('email', user!.email)
          .maybeSingle();

        if (byEmail?.role) {
          setRole((byEmail.role as string).toLowerCase());
          setLoading(false);
          return;
        }

        // Default fallback
        setRole('member');
      } catch {
        setRole('member');
      }
      setLoading(false);
    }

    fetchRole();
  }, [user]);

  return { role, loading };
}
