import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { supabase } from './supabase';

export function useUserRole(user: User | null) {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setRole(null);
      setLoading(false);
      return;
    }

    async function fetchRole() {
      // Try by email first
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

      // Fallback: try by id (uid)
      const { data: byId } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user!.uid)
        .maybeSingle();

      setRole(byId?.role ? (byId.role as string).toLowerCase() : 'member');
      setLoading(false);
    }

    fetchRole();
  }, [user]);

  return { role, loading };
}
