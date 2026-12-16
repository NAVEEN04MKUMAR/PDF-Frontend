import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

export default function MergePdf() {
  const [files, setFiles] = useState([]);
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => api.post('/merge-pdf', toFormData({ pdf: files })));
  };

  return (
    <ToolPage title="Merge PDFs" description="Select 2 to 10 PDFs. They are merged in the order you select them.">
      <form onSubmit={handleSubmit} className="tool-form">
        <PdfFileInput label="PDF files" multiple onChange={setFiles} />
        {files.length > 0 && (
          <ol className="file-list">
            {files.map((file) => (
              <li key={`${file.name}-${file.lastModified}`}>{file.name}</li>
            ))}
          </ol>
        )}
        <button type="submit" disabled={loading || files.length < 2}>
          {loading ? 'Merging...' : 'Merge'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data && <DownloadLink url={data.downloadUrl} filename={data.filename} label="Download merged PDF" />}
    </ToolPage>
  );
}
