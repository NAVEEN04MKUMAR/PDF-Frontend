import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import NumberField from '../../components/NumberField';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

export default function RewritePdf() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => api.post('/rewrite-pdf', toFormData({ file, annotationtext: text, x, y })));
  };

  return (
    <ToolPage
      title="Rewrite text"
      description="Covers an area of the last page with a white box and writes your text on top of it."
    >
      <form onSubmit={handleSubmit} className="tool-form">
        <PdfFileInput onChange={(files) => setFile(files[0] || null)} />
        <div className="field">
          <label htmlFor="rewrite-text">New text</label>
          <input
            id="rewrite-text"
            type="text"
            maxLength={500}
            placeholder="Replacement text"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="field-row">
          <NumberField id="rewrite-x" label="X" value={x} onChange={setX} placeholder="67" />
          <NumberField id="rewrite-y" label="Y" value={y} onChange={setY} placeholder="680" />
        </div>
        <button type="submit" disabled={loading || !file || !text.trim()}>
          {loading ? 'Rewriting...' : 'Rewrite'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data && <DownloadLink url={data.downloadUrl} filename={data.filename} label="Download rewritten PDF" />}
    </ToolPage>
  );
}
