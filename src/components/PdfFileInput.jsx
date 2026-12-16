import PropTypes from 'prop-types';

/** File picker for PDFs. Calls onChange with an array of File objects. */
export default function PdfFileInput({ id = 'pdf-file', label = 'PDF file', multiple = false, onChange, accept }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="file"
        accept={accept || 'application/pdf,.pdf'}
        multiple={multiple}
        onChange={(e) => onChange(Array.from(e.target.files || []))}
      />
    </div>
  );
}

PdfFileInput.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string,
  multiple: PropTypes.bool,
  accept: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};
