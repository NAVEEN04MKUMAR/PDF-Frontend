import PropTypes from 'prop-types';

/** Optional numeric input; an empty value means "use the API default" (shown as placeholder). */
export default function NumberField({ id, label, value, onChange, placeholder }) {
  return (
    <div className="field small">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        min="0"
        step="any"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

NumberField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};
