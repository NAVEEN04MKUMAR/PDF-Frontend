import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import NumberField from '../../components/NumberField';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

export default function AnnotatePdf() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const [fontSize, setFontSize] = useState('');
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => api.post('/annotation-text-pdf', toFormData({ file, annotationtext: text, x, y, fontSize })));
  };

  return (
    <ToolPage
      title="Annotate PDF"
      description="Adds a line of text to the last page. Positions are in PDF points from the bottom-left corner."
    >
      <form onSubmit={handleSubmit} className="tool-form">
        <PdfFileInput onChange={(files) => setFile(files[0] || null)} />
        <div className="field">
          <label htmlFor="annotation-text">Text</label>
          <input
            id="annotation-text"
            type="text"
            maxLength={500}
            placeholder="e.g. Reviewed and approved"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="field-row">
          <NumberField id="annotate-x" label="X" value={x} onChange={setX} placeholder="100" />
          <NumberField id="annotate-y" label="Y" value={y} onChange={setY} placeholder="88" />
          <NumberField id="annotate-size" label="Font size" value={fontSize} onChange={setFontSize} placeholder="12" />
        </div>
        <button type="submit" disabled={loading || !file || !text.trim()}>
          {loading ? 'Annotating...' : 'Annotate'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data && <DownloadLink url={data.downloadUrl} filename={data.filename} label="Download annotated PDF" />}
    </ToolPage>
  );
}
