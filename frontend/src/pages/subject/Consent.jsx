import { useEffect, useState } from 'react';
import { api } from '../../api.js';

export default function Consent() {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => api.consents().then(setItems).catch(() => {});
  useEffect(() => { load(); }, []);

  async function toggle(c) {
    setMsg('');
    try {
      if (c.status === 'granted') {
        await api.withdrawConsent(c.id);
        setMsg(`ถอนความยินยอม "${c.purpose}" แล้ว — ระบบออก Consent Receipt ใหม่ให้คุณ`);
      }
      load();
    } catch (e) { setMsg(e.message); }
  }

  return (
    <div className="container">
      <h1>Consent Center</h1>
      <p className="sub">ดูและจัดการความยินยอมทั้งหมดของคุณ — ปุ่มยอมรับและถอนมีน้ำหนักเท่ากัน</p>
      {msg && <div className="notice" style={{ marginBottom: 16 }}>{msg}</div>}

      {items.map((c) => (
        <div className="consent-item" key={c.id}>
          <div>
            <div style={{ fontWeight: 600 }}>
              {c.purpose}{' '}
              {c.required && <span className="pill tag-req">จำเป็นต่อบริการ</span>}
            </div>
            <div className="hist">
              ให้ผ่าน {c.channel} · เมื่อ {c.grantedAt}
              {c.history?.length > 1 && ` · แก้ไขล่าสุด ${c.history[c.history.length - 1].at?.slice(0, 10)}`}
            </div>
          </div>
          <div className="row">
            <span className={`pill ${c.status === 'granted' ? 'st-completed' : 'st-reviewing'}`}>
              {c.status === 'granted' ? 'ยินยอม' : 'ถอนแล้ว'}
            </span>
            {c.required ? (
              <button className="btn sm line" disabled>ถอนไม่ได้</button>
            ) : c.status === 'granted' ? (
              <button className="btn sm red" onClick={() => toggle(c)}>ถอน Consent</button>
            ) : (
              <button className="btn sm line" disabled>ถอนแล้ว</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
