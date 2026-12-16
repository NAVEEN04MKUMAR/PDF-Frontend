import { useState } from 'react';
import api from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import useBranches from '../../hooks/useBranches';
import ToolPage from '../../components/ToolPage';
import { StatusMessage } from '../../components/Feedback';

export default function DeleteBranch() {
  const { branches, activeBranch, error: loadError, refresh } = useBranches();
  const deletable = branches.filter((branch) => branch !== activeBranch);
  const [choice, setChoice] = useState('');
  // Fall back to the first deletable branch when nothing (or a removed branch) is selected.
  const selected = deletable.includes(choice) ? choice : deletable[0] || '';
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!window.confirm(`Delete branch "${selected}"?`)) return;
    const result = await run(() => api.post('/branch-delete', { branchname: selected }));
    if (result) refresh();
  };

  return (
    <ToolPage title="Delete branch" backTo="/vcs" description="The active branch cannot be deleted.">
      {deletable.length === 0 && !loadError ? (
        <p className="muted">There are no other branches to delete.</p>
      ) : (
        <form onSubmit={handleSubmit} className="tool-form">
          <div className="field">
            <label htmlFor="delete-branch">Branch</label>
            <select id="delete-branch" value={selected} onChange={(e) => setChoice(e.target.value)}>
              {deletable.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="danger" disabled={loading || !selected}>
            {loading ? 'Deleting...' : 'Delete branch'}
          </button>
        </form>
      )}
      <StatusMessage error={error || loadError} message={data?.message} />
    </ToolPage>
  );
}
