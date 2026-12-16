import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import NumberField from '../../components/NumberField';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

export default function ErasePdf() {
  const [file, setFile] = useState(null);
  const [area, setArea] = useState({ x: '', y: '', width: '', height: '' });
  const { loading, error, data, run } = useApiRequest();

  const setField = (name) => (value) => setArea((current) => ({ ...current, [name]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => api.post('/erase-pdf', toFormData({ file, ...area })));
  };

  return (
    <ToolPage
      title="Erase area"
      description="Paints a white rectangle over an area of the last page. The text is hidden visually but is still in the file; use Redact to remove text."
    >
      <form onSubmit={handleSubmit} className="tool-form">
        <PdfFileInput onChange={(files) => setFile(files[0] || null)} />
        <div className="field-row">
          <NumberField id="erase-x" label="X" value={area.x} onChange={setField('x')} placeholder="78" />
          <NumberField id="erase-y" label="Y" value={area.y} onChange={setField('y')} placeholder="680" />
          <NumberField id="erase-width" label="Width" value={area.width} onChange={setField('width')} placeholder="200" />
          <NumberField id="erase-height" label="Height" value={area.height} onChange={setField('height')} placeholder="20" />
        </div>
        <button type="submit" disabled={loading || !file}>
          {loading ? 'Erasing...' : 'Erase'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data && <DownloadLink url={data.downloadUrl} filename={data.filename} label="Download erased PDF" />}
    </ToolPage>
  );
}
