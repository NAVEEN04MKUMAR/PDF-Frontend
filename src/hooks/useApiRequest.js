import { useCallback, useState } from 'react';
import { getErrorMessage } from '../api/client';

/**
 * Tracks loading / error / result state for one API call.
 * `run(request)` takes a function returning an axios promise and stores `response.data`.
 */
export default function useApiRequest() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  const run = useCallback(async (request) => {
    setLoading(true);
    setError('');
    setData(null);
    try {
      const response = await request();
      setData(response.data);
      return response.data;
    } catch (err) {
      setError(getErrorMessage(err));
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setError('');
    setData(null);
  }, []);

  return { loading, error, data, run, reset };
}
