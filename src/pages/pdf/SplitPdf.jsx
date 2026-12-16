import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

export default function SplitPdf() {
  const [file, setFile] = useState(null);
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => api.post('/splitpdf', toFormData({ file })));
  };

  return (
    <ToolPage title="Split PDF" description="Every page is saved as a separate PDF.">
      <form onSubmit={handleSubmit} className="tool-form">
        <PdfFileInput onChange={(files) => setFile(files[0] || null)} />
        <button type="submit" disabled={loading || !file}>
          {loading ? 'Splitting...' : 'Split'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data?.files?.length > 0 && (
        <ul className="download-list">
          {data.files.map((page) => (
            <li key={page.filename}>
              <DownloadLink url={page.downloadUrl} filename={page.filename} label={`Page ${page.page}`} />
            </li>
          ))}
        </ul>
      )}
    </ToolPage>
  );
}
