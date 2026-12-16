import { useCallback, useEffect, useState } from 'react';
import api, { getErrorMessage } from '../api/client';

/** Loads the branch list and the active branch from GET /api/getbranches. */
export default function useBranches() {
  const [branches, setBranches] = useState([]);
  const [activeBranch, setActiveBranch] = useState('');
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    try {
      const { data } = await api.get('/getbranches');
      setBranches(data.branches || []);
      setActiveBranch(data.activebranch || '');
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { branches, activeBranch, error, refresh };
}
