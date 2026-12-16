import { useState } from 'react';
import api, { toFormData } from '../../api/client';
import useApiRequest from '../../hooks/useApiRequest';
import ToolPage from '../../components/ToolPage';
import PdfFileInput from '../../components/PdfFileInput';
import { DownloadLink, StatusMessage } from '../../components/Feedback';

export default function EncryptPdf() {
  const [file, setFile] = useState(null);
  const encryption = useApiRequest();

  const [encryptedFile, setEncryptedFile] = useState(null);
  const [keyHex, setKeyHex] = useState('');
  const [ivHex, setIvHex] = useState('');
  const decryption = useApiRequest();

  const handleEncrypt = async (e) => {
    e.preventDefault();
    decryption.reset();
    const result = await encryption.run(() => api.post('/encrypt-pdf', toFormData({ file })));
    if (result) {
      setKeyHex(result.keyHex);
      setIvHex(result.ivHex);
    }
  };

  // Decrypt the file just encrypted: the backend reads it from its own downloadUrl.
  const decryptLast = () =>
    decryption.run(() =>
      api.post('/decrypt-pdf', {
        fileUrl: encryption.data.downloadUrl,
        keyHex: encryption.data.keyHex,
        ivHex: encryption.data.ivHex,
      }),
    );

  // Decrypt an uploaded .pdf.enc file with a key/IV the user kept.
  const handleDecryptUpload = (e) => {
    e.preventDefault();
    decryption.run(() =>
      api.post('/decrypt-pdf', toFormData({ file: encryptedFile, keyHex: keyHex.trim(), ivHex: ivHex.trim() })),
    );
  };

  const enc = encryption.data;

  return (
    <ToolPage
      title="Encrypt / decrypt"
      description="Encrypts the whole file with AES-256-CBC. The key and IV are shown once and are not stored on the server, so keep them to decrypt the file later."
    >
      <h2>Encrypt</h2>
      <form onSubmit={handleEncrypt} className="tool-form">
        <PdfFileInput onChange={(files) => setFile(files[0] || null)} />
        <button type="submit" disabled={encryption.loading || !file}>
          {encryption.loading ? 'Encrypting...' : 'Encrypt'}
        </button>
      </form>
      <StatusMessage error={encryption.error} message={enc?.message} />
      {enc && (
        <div className="result-box">
          <dl className="key-values">
            <dt>Key (hex)</dt>
            <dd>
              <code>{enc.keyHex}</code>
            </dd>
            <dt>IV (hex)</dt>
            <dd>
              <code>{enc.ivHex}</code>
            </dd>
          </dl>
          <div className="actions">
            <DownloadLink url={enc.downloadUrl} filename={enc.filename} label="Download encrypted file" />
            <button type="button" className="secondary" onClick={decryptLast} disabled={decryption.loading}>
              Decrypt it again
            </button>
          </div>
        </div>
      )}

      <h2>Decrypt a file</h2>
      <form onSubmit={handleDecryptUpload} className="tool-form">
        <PdfFileInput
          id="encrypted-file"
          label="Encrypted file (.pdf.enc)"
          accept=".enc"
          onChange={(files) => setEncryptedFile(files[0] || null)}
        />
        <div className="field">
          <label htmlFor="key-hex">Key (hex)</label>
          <input id="key-hex" type="text" value={keyHex} onChange={(e) => setKeyHex(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="iv-hex">IV (hex)</label>
          <input id="iv-hex" type="text" value={ivHex} onChange={(e) => setIvHex(e.target.value)} />
        </div>
        <button type="submit" disabled={decryption.loading || !encryptedFile || !keyHex || !ivHex}>
          {decryption.loading ? 'Decrypting...' : 'Decrypt'}
        </button>
      </form>
      <StatusMessage error={decryption.error} message={decryption.data?.message} />
      {decryption.data && (
        <DownloadLink
          url={decryption.data.downloadUrl}
          filename={decryption.data.filename}
          label="Download decrypted PDF"
        />
      )}
    </ToolPage>
  );
}
