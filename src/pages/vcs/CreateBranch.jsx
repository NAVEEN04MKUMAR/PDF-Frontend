import { useState } from 'react';
import api from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import { StatusMessage } from '../../components/Feedback';

export default function CreateBranch() {
  const [branchname, setBranchname] = useState('');
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await run(() => api.post('/branch-create', { branchname: branchname.trim() }));
    if (result) setBranchname('');
  };

  return (
    <ToolPage
      title="Create branch"
      backTo="/vcs"
      description="The new branch starts from the latest commit of the active branch."
    >
      <form onSubmit={handleSubmit} className="tool-form">
        <div className="field">
          <label htmlFor="branch-name">Branch name</label>
          <input
            id="branch-name"
            type="text"
            pattern="[A-Za-z0-9_\-]{1,64}"
            placeholder="e.g. feature-login"
            value={branchname}
            onChange={(e) => setBranchname(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading || !branchname.trim()}>
          {loading ? 'Creating...' : 'Create branch'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
    </ToolPage>
  );
}
