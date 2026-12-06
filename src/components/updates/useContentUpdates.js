import { useCallback, useEffect, useState } from 'react';

const EMPTY = { counts: {}, total: 0, items: [] };

export function useContentUpdates(api) {
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;

    api
      .updates()
      .then(({ data: body }) => {
        if (cancelled) return;
        setData({
          counts: body.data?.counts || {},
          total: body.data?.total || 0,
          items: body.data?.items || [],
        });
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [api]);

  const markAllRead = useCallback(async () => {
    await api.markUpdatesSeen({ all: true });
    setData(EMPTY);
    setStatus('ready');
  }, [api]);

  return { ...data, status, markAllRead };
}
