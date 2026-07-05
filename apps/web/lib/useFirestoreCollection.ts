import { useEffect, useState } from 'react';
import { collection, getDocs, limit, orderBy, query, where, type Query } from 'firebase/firestore';
import { db } from './firebase';

export function useFirestoreCollection<T>(collectionName: string, filter?: { field: string; op: any; value: unknown }, order?: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let q: Query = collection(db, collectionName);
    if (filter) {
      q = query(q, where(filter.field, filter.op, filter.value));
    }
    if (order) {
      q = query(q, orderBy(order, 'desc'), limit(20));
    }

    getDocs(q)
      .then((snapshot) => {
        setData(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as T));
      })
      .catch((err) => {
        setError(err.message || 'Unable to load data.');
      })
      .finally(() => setLoading(false));
  }, [collectionName, filter?.field, filter?.op, filter?.value, order]);

  return { data, loading, error };
}
