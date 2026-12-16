import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage, toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import useBranches from '../../hooks/useBranches';
import ToolPage from '../../components/ToolPage';
import SourceFileInput from '../../components/SourceFileInput';
import { StatusMessage } from '../../components/Feedback';

export default function CommitFile() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState([]);
  const [historyError, setHistoryError] = useState('');
  const { activeBranch, error: branchError } = useBranches();
  const { loading, error, data, run } = useApiRequest();

  const loadHistory = useCallback(async () => {
    try {
      const { data: commits } = await api.get('/file-commit-history');
      setHistory(Array.isArray(commits) ? [...commits].reverse() : []);
      setHistoryError('');
    } catch (err) {
      setHistoryError(getErrorMessage(err));
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await run(() => api.post('/file-commit', toFormData({ file, message })));
    if (result) {
      setMessage('');
      loadHistory();
    }
  };

  return (
    <ToolPage title="Commit a file" backTo="/vcs">
      <p className="muted">
        Commits go to the active branch: <strong>{activeBranch || '...'}</strong> (
        <Link to="/vcs/branches/switch">switch branch</Link>).
      </p>
      <form onSubmit={handleSubmit} className="tool-form">
        <SourceFileInput onChange={setFile} />
        <div className="field">
          <label htmlFor="commit-message">Commit message</label>
          <input
            id="commit-message"
            type="text"
            maxLength={200}
            placeholder="Describe the change"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading || !file}>
          {loading ? 'Committing...' : 'Commit'}
        </button>
      </form>
      <StatusMessage error={error || branchError} message={data?.message} />

      <h2>Commit history</h2>
      <StatusMessage error={historyError} />
      {history.length === 0 && !historyError ? (
        <p className="muted">No commits yet.</p>
      ) : (
        <ul className="item-list">
          {history.map((commit) => (
            <li key={commit.hash}>
              <div>
                <strong>{commit.message}</strong>
                <div className="muted small-text">
                  <code>{commit.hash.slice(0, 7)}</code> &middot; {commit.file} &middot; {commit.branch} &middot;{' '}
                  {new Date(commit.timestamp).toLocaleString()}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </ToolPage>
  );
}
