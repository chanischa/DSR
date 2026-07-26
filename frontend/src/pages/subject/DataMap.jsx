import { useEffect, useState } from 'react';
import { api } from '../../api.js';

export default function DataMap() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.dataMap().then(setRows).catch(() => {}); }, []);

  return (
    <div className="container wide">
      <h1>🗺️ My Data Map</h1>
      <p className="sub">ภาพรวมว่าองค์กรมีข้อมูลประเภทใดของคุณ เก็บจากไหน ใช้ทำอะไร ส่งต่อให้ใคร และเก็บนานเท่าใด</p>

      <div className="grid cols2">
        {rows.map((d) => (
          <div className="card" key={d.id}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>📁 {d.label}</div>
            <Field k="เก็บจาก" v={d.source} />
            <Field k="ใช้เพื่อ" v={d.purpose} />
            <Field k="ส่งต่อให้" v={d.sharedWith} />
            <Field k="เก็บไว้นาน" v={d.retention} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({ k, v }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderTop: '1px solid var(--line)' }}>
      <span style={{ color: 'var(--muted)', fontSize: 14 }}>{k}</span>
      <span style={{ fontSize: 14, fontWeight: 500, textAlign: 'right' }}>{v}</span>
    </div>
  );
}
