import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, STAGES, RIGHT_LABEL } from '../../api.js';

const SUBJECT_ID = 'u1';

export default function Track() {
  const { id } = useParams();
  return id ? <Detail id={id} /> : <List />;
}

function List() {
  const [rows, setRows] = useState([]);
  const nav = useNavigate();
  useEffect(() => { api.myRequests(SUBJECT_ID).then(setRows).catch(() => {}); }, []);

  return (
    <div className="container">
      <h1>คำขอของฉัน</h1>
      <p className="sub">ติดตามสถานะคำขอทั้งหมด เหมือนติดตามพัสดุ</p>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead><tr><th>Case ID</th><th>ประเภท</th><th>ช่องทาง</th><th>สถานะ</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="clickable" onClick={() => nav(`/portal/track/${r.id}`)}>
                <td className="caseid">{r.id}</td>
                <td>{RIGHT_LABEL[r.right] || r.right}</td>
                <td>{r.channel}</td>
                <td><span className={`pill st-${r.status}`}>{STAGES.find((s) => s.key === r.status)?.th}</span></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={4} className="empty">ยังไม่มีคำขอ</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Detail({ id }) {
  const [r, setR] = useState(null);
  const nav = useNavigate();
  useEffect(() => { api.request(id).then(setR).catch(() => {}); }, [id]);
  if (!r) return <div className="container"><p className="empty">กำลังโหลด…</p></div>;

  const currentIdx = STAGES.findIndex((s) => s.key === r.status);
  const tl = (stage) => r.timeline.find((t) => t.stage === stage);
  const due = new Date(r.dueAt).toLocaleDateString('th-TH');

  return (
    <div className="container">
      <span className="back" onClick={() => nav('/portal/track')} style={{ cursor: 'pointer' }}>← คำขอทั้งหมด</span>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h1 className="caseid" style={{ color: 'var(--brand)' }}>{r.id}</h1>
        <span className={`pill st-${r.status}`}>{STAGES[currentIdx]?.th}</span>
      </div>
      <p className="sub">{RIGHT_LABEL[r.right]} · ส่งผ่าน {r.channel} · กำหนดเสร็จ {due}</p>

      <div className="card">
        <h4 style={{ marginTop: 0 }}>📦 สถานะการดำเนินการ</h4>
        <ul className="tracker">
          {STAGES.map((s, i) => {
            const cls = i < currentIdx ? 'done' : i === currentIdx ? 'current' : '';
            const at = tl(s.key)?.at;
            return (
              <li key={s.key} className={cls}>
                <span className="dot">{i < currentIdx ? '✓' : i + 1}</span>
                <div>
                  <div className="label">{s.th}</div>
                  <div className="meta">
                    {at ? `${new Date(at).toLocaleString('th-TH')} · ${tl(s.key)?.by || ''}` :
                      i === currentIdx ? 'กำลังดำเนินการ' : 'รอดำเนินการ'}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {r.decision && (
        <div className="card" style={{ marginTop: 14 }}>
          <h4 style={{ marginTop: 0 }}>ผลการพิจารณา</h4>
          <p><strong>{decisionLabel(r.decision.type)}</strong></p>
          {r.decision.reason && <p className="sub">เหตุผล: {r.decision.reason}</p>}
          <p className="meta" style={{ color: 'var(--muted)', fontSize: 13 }}>
            โดย {r.decision.decidedBy} · {new Date(r.decision.decidedAt).toLocaleString('th-TH')}
          </p>
        </div>
      )}
    </div>
  );
}

function decisionLabel(t) {
  return { approve: '✅ อนุมัติ', partial: '🟡 อนุมัติบางส่วน', reject: '⛔ ปฏิเสธ', more_info: '📄 ขอข้อมูลเพิ่มเติม' }[t] || t;
}
