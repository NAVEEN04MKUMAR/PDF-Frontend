import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: 'Repositories',
    links: [
      { to: '/vcs/repositories/new', label: 'Create repository' },
      { to: '/vcs/repositories', label: 'List / delete repositories' },
    ],
  },
  {
    title: 'Files and commits',
    links: [
      { to: '/vcs/track', label: 'Track a file' },
      { to: '/vcs/commit', label: 'Commit a file and view history' },
    ],
  },
  {
    title: 'Branches',
    links: [
      { to: '/vcs/branches/new', label: 'Create branch' },
      { to: '/vcs/branches/switch', label: 'Switch branch' },
      { to: '/vcs/branches/delete', label: 'Delete branch' },
    ],
  },
];

export default function VcsDashboard() {
  return (
    <section>
      <h1>Version control</h1>
      <p className="muted">
        A small Git-like module built for learning: repositories, file snapshots, commits and branches, stored as
        files on the server.
      </p>
      <div className="card-grid">
        {SECTIONS.map((section) => (
          <div key={section.title} className="card static">
            <h2>{section.title}</h2>
            <ul className="link-list">
              {section.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
