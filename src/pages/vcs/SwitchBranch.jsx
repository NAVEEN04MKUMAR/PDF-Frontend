import { useEffect, useState } from 'react';
import api from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import useBranches from '../../hooks/useBranches';
import ToolPage from '../../components/ToolPage';
import { StatusMessage } from '../../components/Feedback';

export default function SwitchBranch() {
  const { branches, activeBranch, error: loadError, refresh } = useBranches();
  const [selected, setSelected] = useState('');
  const { loading, error, data, run } = useApiRequest();

  useEffect(() => {
    setSelected(activeBranch);
  }, [activeBranch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await run(() => api.post('/branch-change', { branchname: selected }));
    if (result) refresh();
  };

  return (
    <ToolPage title="Switch branch" backTo="/vcs">
      <p className="muted">
        Active branch: <strong>{activeBranch || '...'}</strong>
      </p>
      <form onSubmit={handleSubmit} className="tool-form">
        <div className="field">
          <label htmlFor="switch-branch">Branch</label>
          <select id="switch-branch" value={selected} onChange={(e) => setSelected(e.target.value)}>
            {branches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" disabled={loading || !selected || selected === activeBranch}>
          {loading ? 'Switching...' : 'Switch'}
        </button>
      </form>
      <StatusMessage error={error || loadError} message={data?.message} />
    </ToolPage>
  );
}
