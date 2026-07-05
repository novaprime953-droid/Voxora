import { useEffect, useState } from 'react';
import { supabase } from './supabase';

export function useRealtimeTable<T>(tableName: string, filter?: { column: string; value: string }, orderBy?: { column: string; ascending?: boolean }, page = 1, pageSize = 12) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let channel: any;
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      const offset = (page - 1) * pageSize;
      let query: any = supabase.from(tableName).select('*');
      if (filter?.value) {
        query = query.ilike(filter.column, `%${filter.value}%`);
      }
      if (orderBy?.column) {
        query = query.order(orderBy.column, { ascending: orderBy.ascending ?? false });
      }
      query = query.range(offset, offset + pageSize - 1);

      const { data: rows, error: queryError } = await query;
      if (!isMounted) return;
      if (queryError) {
        setError(queryError.message);
      } else {
        setData(rows ?? []);
      }
      setLoading(false);
    };

    load();

    channel = supabase
      .channel(`realtime-${tableName}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: tableName },
        () => {
          load();
        },
      )
      .subscribe();

    return () => {
      isMounted = false;
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [tableName, filter?.column, filter?.value, orderBy?.column, orderBy?.ascending, page, pageSize]);

  return { data, loading, error };
}
