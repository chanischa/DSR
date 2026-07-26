import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, STAGES, RIGHT_LABEL } from '../../api.js';

export default function Case() {
  const { id } = useParams();
  const nav = useNavigate();
  const [r, setR] = useState(null);
  const [audit, setAudit] = useState([]);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);

  const load = () => {
    api.request(id).then(setR).catch(() => {});
    api.audit(id).then(setAudit).catch(() => {});
  };
  useEffect(() => { load(); }, [id]);
  if (!r) return <div className="container"><p className="empty">กำลังโหลด…</p></div>;

  const currentIdx = STAGES.findIndex((s) => s.key === r.status);

  async function advance() { setBusy(true); await api.advance(id); load(); setBusy(false); }
  async function decide(type) {
    setBusy(true);
    await api.decision(id, { type, reason, decidedBy: 'DPO' });
    setReason(''); load(); setBusy(false);
  }

  return (
    <div className="container wide">
      <span className="back" onClick={() => nav('/dpo')} style={{ cursor: 'pointer' }}>← คิวคำขอ</span>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h1 className="caseid" style={{ color: 'var(--brand)' }}>{r.id}</h1>
        <span className={`pill st-${r.status}`}>{STAGES[currentIdx]?.th}</span>
      </div>
      <p className="sub">
        {r.subjectName} · {RIGHT_LABEL[r.right]} · ส่งผ่าน {r.channel} · กำหนดเสร็จ {new Date(r.dueAt).toLocaleDateString('th-TH')}
      </p>
      {r.situation && <div className="notice" style={{ marginBottom: 16 }}>สถานการณ์ผู้ใช้: “{r.situation}”</div>}

      <div className="grid cols2" style={{ alignItems: 'start' }}>
        {/* Left: routing + tasks + decision */}
        <div>
          <div className="card">
            <h4 style={{ marginTop: 0 }}>🔀 Smart Routing — ส่งงานอัตโนมัติ</h4>
            {r.tasks?.map((t, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
                <span>{t.owner}</span>
                <span className={`pill ${t.status === 'done' ? 'st-completed' : t.status === 'in_progress' ? 'st-reviewing' : 'tag-req'}`}>
                  {t.status === 'done' ? 'เสร็จ' : t.status === 'in_progress' ? 'กำลังทำ' : 'รอ'}
                </span>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: 14 }}>
            <h4 style={{ marginTop: 0 }}>⚖️ การพิจารณา (Human-in-the-Loop)</h4>
            {r.decision ? (
              <p><strong>{decisionLabel(r.decision.type)}</strong><br />
                <span className="sub">{r.decision.reason} · โดย {r.decision.decidedBy}</span></p>
            ) : (
              <>
                <p className="sub">ระบบช่วยแนะนำ แต่การตัดสินใจต้องมีเจ้าหน้าที่รับผิดชอบและบันทึกเหตุผล</p>
                <button className="btn ghost sm" disabled={busy || r.status === 'completed'} onClick={advance}>
                  → เลื่อนไปขั้นถัดไป ({STAGES[Math.min(currentIdx + 1, 5)]?.th})
                </button>
                <textarea className="field" style={{ margin: '12px 0', minHeight: 70 }}
                  placeholder="เหตุผลการตัดสินใจ (บันทึกใน Audit Log)"
                  value={reason} onChange={(e) => setReason(e.target.value)} />
                <div className="row">
                  <button className="btn green sm" disabled={busy} onClick={() => decide('approve')}>อนุมัติ</button>
                  <button className="btn amber sm" disabled={busy} onClick={() => decide('partial')}>อนุมัติบางส่วน</button>
                  <button className="btn line sm" disabled={busy} onClick={() => decide('more_info')}>ขอข้อมูลเพิ่ม</button>
                  <button className="btn red sm" disabled={busy} onClick={() => decide('reject')}>ปฏิเสธ</button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: timeline + audit */}
        <div>
          <div className="card">
            <h4 style={{ marginTop: 0 }}>📦 ไทม์ไลน์</h4>
            <ul className="tracker">
              {STAGES.map((s, i) => {
                const cls = i < currentIdx ? 'done' : i === currentIdx ? 'current' : '';
                const t = r.timeline.find((x) => x.stage === s.key);
                return (
                  <li key={s.key} className={cls}>
                    <span className="dot">{i < currentIdx ? '✓' : i + 1}</span>
                    <div><div className="label">{s.th}</div>
                      <div className="meta">{t ? new Date(t.at).toLocaleString('th-TH') : '—'}</div></div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="card" style={{ marginTop: 14 }}>
            <h4 style={{ marginTop: 0 }}>🧾 Audit Log</h4>
            {audit.map((a, i) => (
              <div key={i} style={{ padding: '7px 0', borderTop: i ? '1px solid var(--line)' : 'none', fontSize: 13 }}>
                <div>{a.event}</div>
                <div className="meta" style={{ color: 'var(--muted)' }}>{new Date(a.at).toLocaleString('th-TH')} · {a.actor}</div>
              </div>
            ))}
            {audit.length === 0 && <p className="sub">ยังไม่มีบันทึก</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function decisionLabel(t) {
  return { approve: '✅ อนุมัติ', partial: '🟡 อนุมัติบางส่วน', reject: '⛔ ปฏิเสธ', more_info: '📄 ขอข้อมูลเพิ่มเติม' }[t] || t;
}
