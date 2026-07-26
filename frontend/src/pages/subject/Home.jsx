import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api.js';

export default function Home() {
  const [situations, setSituations] = useState([]);
  const nav = useNavigate();

  useEffect(() => { api.situations().then(setSituations).catch(() => {}); }, []);

  function pick(s) {
    // Situation -> Request flow (wizard recommend happens there)
    nav('/portal/request', { state: { situationId: s.id, right: s.right, text: s.text } });
  }

  return (
    <div className="container">
      <h1>วันนี้คุณต้องการจัดการข้อมูลเรื่องใด?</h1>
      <p className="sub">เลือกจากสถานการณ์จริง — ไม่ต้องรู้ชื่อสิทธิตามกฎหมาย ระบบจะแนะนำให้เอง</p>

      <div className="grid" style={{ gap: 12 }}>
        {situations.map((s) => (
          <button key={s.id} className="situation" onClick={() => pick(s)}>
            <span className="emoji">{s.icon}</span>
            <span>{s.text}</span>
            <span style={{ marginLeft: 'auto', color: 'var(--brand)' }}>→</span>
          </button>
        ))}
      </div>

      <h2>ทางลัด</h2>
      <div className="grid cols3">
        <div className="card" onClick={() => nav('/portal/track')} style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: 24 }}>📦</div>
          <strong>ติดตามคำขอ</strong>
          <p className="sub" style={{ margin: '4px 0 0' }}>ดูสถานะคำขอแบบเรียลไทม์</p>
        </div>
        <div className="card" onClick={() => nav('/portal/consent')} style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: 24 }}>✅</div>
          <strong>Consent Center</strong>
          <p className="sub" style={{ margin: '4px 0 0' }}>จัดการความยินยอมทั้งหมด</p>
        </div>
        <div className="card" onClick={() => nav('/portal/data-map')} style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: 24 }}>🗺️</div>
          <strong>My Data Map</strong>
          <p className="sub" style={{ margin: '4px 0 0' }}>องค์กรมีข้อมูลอะไรของคุณ</p>
        </div>
      </div>
    </div>
  );
}
