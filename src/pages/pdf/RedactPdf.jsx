import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

export default function RedactPdf() {
  const [file, setFile] = useState(null);
  const [term, setTerm] = useState('');
  const [terms, setTerms] = useState([]);
  const { loading, error, data, run } = useApiRequest();

  const addTerm = () => {
    const value = term.trim();
    if (value && !terms.includes(value)) setTerms([...terms, value]);
    setTerm('');
  };

  const removeTerm = (value) => setTerms(terms.filter((item) => item !== value));

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => api.post('/redaction-pdf', toFormData({ file, redactionitems: JSON.stringify(terms) })));
  };

  return (
    <ToolPage
      title="Redact"
      description="Each term, plus an amount that follows it (e.g. “Salary: $5,000”), is replaced with [REDACTED]. The result is a new text-only PDF; the original layout is not kept."
    >
      <form onSubmit={handleSubmit} className="tool-form">
        <PdfFileInput onChange={(files) => setFile(files[0] || null)} />
        <div className="field">
          <label htmlFor="redact-term">Term to redact</label>
          <div className="inline">
            <input
              id="redact-term"
              type="text"
              placeholder="e.g. Salary"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTerm();
                }
              }}
            />
            <button type="button" className="secondary" onClick={addTerm} disabled={!term.trim()}>
              Add
            </button>
          </div>
        </div>
        {terms.length > 0 && (
          <ul className="chips">
            {terms.map((item) => (
              <li key={item}>
                {item}
                <button type="button" aria-label={`Remove ${item}`} onClick={() => removeTerm(item)}>
                  &times;
                </button>
              </li>
            ))}
          </ul>
        )}
        <button type="submit" disabled={loading || !file || terms.length === 0}>
          {loading ? 'Redacting...' : 'Redact'}
        </button>
      </form>
      <StatusMessage error={error} message={data?.message} />
      {data && <DownloadLink url={data.downloadUrl} filename={data.filename} label="Download redacted PDF" />}
    </ToolPage>
  );
}
