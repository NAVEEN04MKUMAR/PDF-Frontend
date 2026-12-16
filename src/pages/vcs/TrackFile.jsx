import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import SourceFileInput from '../../components/SourceFileInput';
import { StatusMessage } from '../../components/Feedback';

export default function TrackFile() {
  const [file, setFile] = useState(null);
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => api.post('/file-upload', toFormData({ file })));
  };

  return (
    <ToolPage
      title="Track a file"
      backTo="/vcs"
      description="Stores a snapshot of the file under the SHA-1 hash of its content. Identical content is stored only once."
    >
      <form onSubmit={handleSubmit} className="tool-form">
        <SourceFileInput onChange={setFile} />
        <button type="submit" disabled={loading || !file}>
          {loading ? 'Uploading...' : 'Track file'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data?.filehash && (
        <p>
          Content hash: <code>{data.filehash}</code>
        </p>
      )}
    </ToolPage>
  );
}
