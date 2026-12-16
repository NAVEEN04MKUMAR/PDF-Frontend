import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AnnotatePdf from './pages/pdf/AnnotatePdf';
import ConvertToDocx from './pages/pdf/ConvertToDocx';
import EncryptPdf from './pages/pdf/EncryptPdf';
import ErasePdf from './pages/pdf/ErasePdf';
import MergePdf from './pages/pdf/MergePdf';
import RedactPdf from './pages/pdf/RedactPdf';
import ReorderPdf from './pages/pdf/ReorderPdf';
import RewritePdf from './pages/pdf/RewritePdf';
import SplitPdf from './pages/pdf/SplitPdf';
import VcsDashboard from './pages/vcs/VcsDashboard';
import CreateRepository from './pages/vcs/CreateRepository';
import Repositories from './pages/vcs/Repositories';
import TrackFile from './pages/vcs/TrackFile';
import CommitFile from './pages/vcs/CommitFile';
import CreateBranch from './pages/vcs/CreateBranch';
import SwitchBranch from './pages/vcs/SwitchBranch';
import DeleteBranch from './pages/vcs/DeleteBranch';

function NotFound() {
  return (
    <section>
      <h1>Page not found</h1>
      <Link to="/">Back to the PDF tools</Link>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/merge" element={<MergePdf />} />
          <Route path="/split" element={<SplitPdf />} />
          <Route path="/reorder" element={<ReorderPdf />} />
          <Route path="/annotate" element={<AnnotatePdf />} />
          <Route path="/rewrite" element={<RewritePdf />} />
          <Route path="/erase" element={<ErasePdf />} />
          <Route path="/redact" element={<RedactPdf />} />
          <Route path="/convert-to-docx" element={<ConvertToDocx />} />
          <Route path="/encrypt" element={<EncryptPdf />} />

          <Route path="/vcs" element={<VcsDashboard />} />
          <Route path="/vcs/repositories" element={<Repositories />} />
          <Route path="/vcs/repositories/new" element={<CreateRepository />} />
          <Route path="/vcs/track" element={<TrackFile />} />
          <Route path="/vcs/commit" element={<CommitFile />} />
          <Route path="/vcs/branches/new" element={<CreateBranch />} />
          <Route path="/vcs/branches/switch" element={<SwitchBranch />} />
          <Route path="/vcs/branches/delete" element={<DeleteBranch />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
