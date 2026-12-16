import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import { StatusMessage } from '../../components/Feedback';

export default function CreateRepository() {
  const [reponame, setReponame] = useState('');
  const [description, setDescription] = useState('');
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await run(() => api.post('/create-repo', { reponame: reponame.trim(), description }));
    if (result) {
      setReponame('');
      setDescription('');
    }
  };

  return (
    <ToolPage title="Create repository" backTo="/vcs" description="Names may contain letters, digits, _ and -.">
      <form onSubmit={handleSubmit} className="tool-form">
        <div className="field">
          <label htmlFor="repo-name">Repository name</label>
          <input
            id="repo-name"
            type="text"
            pattern="[A-Za-z0-9_\-]{1,64}"
            value={reponame}
            onChange={(e) => setReponame(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="repo-description">Description</label>
          <input
            id="repo-description"
            type="text"
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading || !reponame.trim() || !description.trim()}>
          {loading ? 'Creating...' : 'Create'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data && <Link to="/vcs/repositories">View all repositories</Link>}
    </ToolPage>
  );
}
