import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import Home from './pages/subject/Home.jsx';
import Request from './pages/subject/Request.jsx';
import Track from './pages/subject/Track.jsx';
import Consent from './pages/subject/Consent.jsx';
import DataMap from './pages/subject/DataMap.jsx';
import Dashboard from './pages/dpo/Dashboard.jsx';
import Case from './pages/dpo/Case.jsx';

function SubjectLayout({ children }) {
  return (
    <>
      <header className="topbar">
        <Link to="/portal" className="brand"><span className="logo">🔐</span> MyPrivacy Hub</Link>
        <nav className="nav">
          <NavLink to="/portal" end>หน้าแรก</NavLink>
          <NavLink to="/portal/track">ติดตามคำขอ</NavLink>
          <NavLink to="/portal/consent">Consent</NavLink>
          <NavLink to="/portal/data-map">ข้อมูลของฉัน</NavLink>
        </nav>
        <span className="who">👤 สมชาย</span>
      </header>
      {children}
    </>
  );
}

function DpoLayout({ children }) {
  return (
    <>
      <header className="topbar">
        <Link to="/dpo" className="brand"><span className="logo" style={{ background: '#1a2233' }}>🛡️</span> DPO Operations</Link>
        <nav className="nav">
          <NavLink to="/dpo" end>คิวคำขอ</NavLink>
          <Link to="/portal">↪ มุมมองผู้ใช้</Link>
        </nav>
        <span className="who">DPO · Privacy Office</span>
      </header>
      {children}
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/portal" element={<SubjectLayout><Home /></SubjectLayout>} />
      <Route path="/portal/request" element={<SubjectLayout><Request /></SubjectLayout>} />
      <Route path="/portal/track" element={<SubjectLayout><Track /></SubjectLayout>} />
      <Route path="/portal/track/:id" element={<SubjectLayout><Track /></SubjectLayout>} />
      <Route path="/portal/consent" element={<SubjectLayout><Consent /></SubjectLayout>} />
      <Route path="/portal/data-map" element={<SubjectLayout><DataMap /></SubjectLayout>} />
      <Route path="/dpo" element={<DpoLayout><Dashboard /></DpoLayout>} />
      <Route path="/dpo/case/:id" element={<DpoLayout><Case /></DpoLayout>} />
    </Routes>
  );
}
