import PropTypes from 'prop-types';

// Extensions accepted by the backend's version-control endpoints (max 1 MB).
export const SOURCE_FILE_ACCEPT = '.html,.htm,.css,.js,.jsx,.ts,.tsx,.json,.md,.txt';

export default function SourceFileInput({ id = 'source-file', onChange }) {
  return (
    <div className="field">
      <label htmlFor={id}>File ({SOURCE_FILE_ACCEPT.replaceAll(',', ' ')})</label>
      <input id={id} type="file" accept={SOURCE_FILE_ACCEPT} onChange={(e) => onChange(e.target.files?.[0] || null)} />
    </div>
  );
}

SourceFileInput.propTypes = {
  id: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};
