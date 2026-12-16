import PropTypes from 'prop-types';

/** Shows an error (role="alert") or a success message. */
export function StatusMessage({ error, message }) {
  if (error) {
    return (
      <p className="status error" role="alert">
        {error}
      </p>
    );
  }
  if (message) return <p className="status success">{message}</p>;
  return null;
}

StatusMessage.propTypes = {
  error: PropTypes.string,
  message: PropTypes.string,
};

/**
 * Link to a generated file. The backend returns `downloadUrl` pointing either at
 * GET /api/download/:filename (sent as an attachment) or at Cloudinary.
 */
export function DownloadLink({ url, filename, label = 'Download' }) {
  if (!url) return null;
  return (
    <a className="button download" href={url} target="_blank" rel="noopener noreferrer" download={filename}>
      {label}
      {filename && <span className="filename">{filename}</span>}
    </a>
  );
}

DownloadLink.propTypes = {
  url: PropTypes.string,
  filename: PropTypes.string,
  label: PropTypes.string,
};
