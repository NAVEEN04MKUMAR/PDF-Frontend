import { Link } from 'react-router-dom';

const PDF_TOOLS = [
  { to: '/merge', title: 'Merge PDFs', text: 'Combine 2 to 10 PDFs into one file.' },
  { to: '/split', title: 'Split PDF', text: 'Save every page as its own PDF.' },
  { to: '/reorder', title: 'Reorder pages', text: 'Rearrange pages or keep only some of them.' },
  { to: '/annotate', title: 'Annotate', text: 'Add a line of text to the last page.' },
  { to: '/rewrite', title: 'Rewrite text', text: 'Cover an area and write new text over it.' },
  { to: '/erase', title: 'Erase area', text: 'Cover an area of the last page with white.' },
  { to: '/redact', title: 'Redact', text: 'Replace sensitive terms with [REDACTED].' },
  { to: '/convert-to-docx', title: 'PDF to Word', text: 'Extract the text into a .docx file.' },
  { to: '/encrypt', title: 'Encrypt / decrypt', text: 'AES-256 encrypt a PDF and decrypt it again.' },
];

export default function Dashboard() {
  return (
    <section>
      <h1>PDF tools</h1>
      <p className="muted">Upload a PDF, pick a tool and download the result.</p>
      <ul className="card-grid">
        {PDF_TOOLS.map((tool) => (
          <li key={tool.to}>
            <Link to={tool.to} className="card">
              <h2>{tool.title}</h2>
              <p>{tool.text}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="muted">
        Also included: a small file-based <Link to="/vcs">version-control module</Link> (repositories, commits
        and branches).
      </p>
    </section>
  );
}
