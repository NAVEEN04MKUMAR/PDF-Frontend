import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

export default function ConvertToDocx() {
  const [file, setFile] = useState(null);
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => api.post('/converttodocx', toFormData({ file })));
  };

  return (
    <ToolPage
      title="PDF to Word"
      description="Extracts the text into a .docx file, one paragraph per line. Images and layout are not kept, and scanned PDFs have no text to extract."
    >
      <form onSubmit={handleSubmit} className="tool-form">
        <PdfFileInput onChange={(files) => setFile(files[0] || null)} />
        <button type="submit" disabled={loading || !file}>
          {loading ? 'Converting...' : 'Convert'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data && <DownloadLink url={data.downloadUrl} filename={data.filename} label="Download .docx" />}
    </ToolPage>
  );
}
