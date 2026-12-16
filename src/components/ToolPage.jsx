import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

/** Common frame for a single tool page: back link, title, short description. */
export default function ToolPage({ title, description, backTo = '/', children }) {
  return (
    <section className="tool-page">
      <Link to={backTo} className="back-link">
        &larr; Back
      </Link>
      <h1>{title}</h1>
      {description && <p className="muted">{description}</p>}
      {children}
    </section>
  );
}

ToolPage.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.node,
  backTo: PropTypes.string,
  children: PropTypes.node,
};
