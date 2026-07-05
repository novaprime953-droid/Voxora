import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from './firebase';

export function useUserRole(user: User | null) {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setRole(null);
      setLoading(false);
      return;
    }

    const ref = doc(db, 'users', user.uid);
    const unsubscribe = onSnapshot(
      ref,
      (snapshot) => {
        const rawRole = snapshot.exists() ? (snapshot.data().role as string | undefined) : undefined;
        setRole(rawRole ? rawRole.toLowerCase() : 'member');
        setLoading(false);
      },
      () => {
        setRole('member');
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [user]);

  return { role, loading };
}
