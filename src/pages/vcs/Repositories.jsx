import { useCallback, useEffect, useState } from 'react';
import api, { getErrorMessage } from '../../api/client';
import ToolPage from '../../components/ToolPage';
import { StatusMessage } from '../../components/Feedback';

export default function Repositories() {
  const [repositories, setRepositories] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadRepositories = useCallback(async () => {
    try {
      const { data } = await api.get('/get-repo');
      setRepositories(data.repositories || []);
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    loadRepositories();
  }, [loadRepositories]);

  const handleDelete = async (name) => {
    if (!window.confirm(`Delete repository "${name}"? This cannot be undone.`)) return;
    try {
      const { data } = await api.delete(`/delete-repo/${encodeURIComponent(name)}`);
      setMessage(data.message);
      setError('');
      loadRepositories();
    } catch (err) {
      setMessage('');
      setError(getErrorMessage(err));
    }
  };

  return (
    <ToolPage title="Repositories" backTo="/vcs">
      <StatusMessage error={error} message={message} />
      {loaded && repositories.length === 0 && !error && <p className="muted">No repositories yet.</p>}
      {repositories.length > 0 && (
        <ul className="item-list">
          {repositories.map((repo) => (
            <li key={repo.name}>
              <div>
                <strong>{repo.name}</strong>
                {repo.description && <span className="muted"> &mdash; {repo.description}</span>}
                {repo.createdAt && (
                  <div className="muted small-text">Created {new Date(repo.createdAt).toLocaleString()}</div>
                )}
              </div>
              <button type="button" className="danger" onClick={() => handleDelete(repo.name)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </ToolPage>
  );
}
