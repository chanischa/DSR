import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, STAGES, RIGHT_LABEL } from '../../api.js';

export default function Dashboard() {
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState('');
  const nav = useNavigate();

  useEffect(() => { api.queue(filter).then(setRows).catch(() => {}); }, [filter]);

  const counts = STAGES.map((s) => ({
    ...s, n: rows.filter((r) => r.status === s.key).length,
  }));
  const overdue = (dueAt) => new Date(dueAt) < new Date();

  return (
    <div className="container wide">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h1>คิวคำขอ (DSR Queue)</h1>
        <select className="field" style={{ width: 'auto' }} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">ทุกสถานะ</option>
          {STAGES.map((s) => <option key={s.key} value={s.key}>{s.th}</option>)}
        </select>
      </div>
      <p className="sub">คำขอจากทุกช่องทางรวมอยู่ที่เดียว — เว็บ, Call Center, สาขา, Email</p>

      <div className="grid cols3" style={{ marginBottom: 20 }}>
        <Stat label="คำขอทั้งหมด" value={rows.length} tone="brand" />
        <Stat label="กำลังดำเนินการ" value={rows.filter((r) => r.status !== 'completed').length} tone="amber" />
        <Stat label="เกินกำหนด" value={rows.filter((r) => r.status !== 'completed' && overdue(r.dueAt)).length} tone="red" />
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr><th>Case ID</th><th>ผู้ยื่น</th><th>ประเภท</th><th>ช่องทาง</th><th>ส่งต่อไปยัง</th><th>กำหนดเสร็จ</th><th>สถานะ</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="clickable" onClick={() => nav(`/dpo/case/${r.id}`)}>
                <td className="caseid">{r.id}</td>
                <td>{r.subjectName}</td>
                <td>{RIGHT_LABEL[r.right] || r.right}</td>
                <td>{r.channel}</td>
                <td>{r.routedTo.join(', ')}</td>
                <td className={r.status !== 'completed' && overdue(r.dueAt) ? 'due-warn' : ''}>
                  {new Date(r.dueAt).toLocaleDateString('th-TH')}
                </td>
                <td><span className={`pill st-${r.status}`}>{STAGES.find((s) => s.key === r.status)?.th}</span></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={7} className="empty">ไม่มีคำขอในสถานะนี้</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value, tone }) {
  const color = { brand: 'var(--brand)', amber: 'var(--amber)', red: 'var(--red)' }[tone];
  return (
    <div className="card">
      <div style={{ fontSize: 30, fontWeight: 700, color }}>{value}</div>
      <div className="sub" style={{ margin: 0 }}>{label}</div>
    </div>
  );
}
