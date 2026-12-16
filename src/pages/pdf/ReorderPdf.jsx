import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

/** "3, 1, 2" -> [2, 0, 1] (the API expects zero-based page indexes). */
function parsePageOrder(text) {
  const parts = text.split(',').map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) return null;
  const pages = parts.map(Number);
  if (pages.some((page) => !Number.isInteger(page) || page < 1)) return null;
  return pages.map((page) => page - 1);
}

export default function ReorderPdf() {
  const [file, setFile] = useState(null);
  const [orderText, setOrderText] = useState('');
  const [inputError, setInputError] = useState('');
  const { loading, error, data, run } = useApiRequest();

  const handleSubmit = (e) => {
    e.preventDefault();
    const order = parsePageOrder(orderText);
    if (!order) {
      setInputError('Enter page numbers starting at 1, separated by commas (for example 3, 1, 2).');
      return;
    }
    setInputError('');
    run(() => api.post('/reorder-pdf', toFormData({ file, order: JSON.stringify(order) })));
  };

  return (
    <ToolPage
      title="Reorder pages"
      description="List the pages in the order you want. Pages you leave out are removed from the result."
    >
      <form onSubmit={handleSubmit} className="tool-form">
        <PdfFileInput onChange={(files) => setFile(files[0] || null)} />
        <div className="field">
          <label htmlFor="page-order">New page order</label>
          <input
            id="page-order"
            type="text"
            placeholder="e.g. 3, 1, 2"
            value={orderText}
            onChange={(e) => setOrderText(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading || !file || !orderText.trim()}>
          {loading ? 'Reordering...' : 'Reorder'}
        </button>
      </form>
      <StatusMessage error={inputError || error} message={data?.message} />
      {data && <DownloadLink url={data.downloadUrl} filename={data.filename} label="Download reordered PDF" />}
    </ToolPage>
  );
}
