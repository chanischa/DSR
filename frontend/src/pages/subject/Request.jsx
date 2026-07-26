import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { api } from '../../api.js';

const GUIDED = [
  { text: 'อยากเห็นข้อมูลที่องค์กรมี', right: 'access' },
  { text: 'ข้อมูลผิด อยากแก้ไข', right: 'rectification' },
  { text: 'อยากให้ลบข้อมูล', right: 'erasure' },
  { text: 'อยากหยุดการตลาด', right: 'withdraw_consent' },
];

export default function Request() {
  const { state } = useLocation();
  const nav = useNavigate();
  const [step, setStep] = useState(0);           // 0 recommend · 1 impact · 2 verify · 3 done
  const [right, setRight] = useState(state?.right || null);
  const [rec, setRec] = useState(null);
  const [otp, setOtp] = useState('');
  const [caseData, setCaseData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const situationText = state?.text || '';

  useEffect(() => {
    if (!right) return;
    api.recommend({ right }).then(setRec).catch((e) => setErr(e.message));
  }, [right]);

  if (!state) {
    return <div className="container"><p className="empty">เริ่มจาก <Link to="/portal">หน้าแรก</Link></p></div>;
  }

  // "ไม่แน่ใจ" → guided Q&A
  if (!right) {
    return (
      <div className="container">
        <Link to="/portal" className="back">← กลับ</Link>
        <h1>มาช่วยกันหาสิทธิที่เหมาะกับคุณ</h1>
        <p className="sub">สิ่งที่ใกล้เคียงกับความต้องการของคุณมากที่สุดคืออะไร?</p>
        <div className="grid" style={{ gap: 12 }}>
          {GUIDED.map((g) => (
            <button key={g.right} className="situation" onClick={() => setRight(g.right)}>
              <span>{g.text}</span><span style={{ marginLeft: 'auto', color: 'var(--brand)' }}>→</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  async function submit() {
    setBusy(true); setErr('');
    try {
      const created = await api.createRequest({ right, situation: situationText, channel: 'web' });
      await api.verify(created.id, otp);
      setCaseData(created);
      setStep(3);
    } catch (e) { setErr(e.message); }
    setBusy(false);
  }

  return (
    <div className="container">
      <Link to="/portal" className="back">← กลับหน้าแรก</Link>
      <Stepper step={step} />

      {step === 0 && rec && (
        <div className="card">
          <span className="pill st-submitted">สิทธิที่แนะนำ</span>
          <h1 style={{ marginTop: 10 }}>{rec.right.title}</h1>
          <p>{rec.right.plain}</p>
          <div className="notice">ℹ️ {rec.disclaimer}</div>
          <div className="row" style={{ marginTop: 18 }}>
            <button className="btn" onClick={() => setStep(1)}>ดูผลกระทบก่อนส่งคำขอ →</button>
          </div>
        </div>
      )}

      {step === 1 && rec && (
        <div className="card">
          <h1>ก่อนส่งคำขอ — สิ่งที่จะเกิดขึ้น</h1>
          <p className="sub">เพื่อให้แน่ใจว่าคำขอตรงกับสิ่งที่คุณต้องการจริง</p>
          <div className="impact">
            <div className="box will">
              <h4>✅ สิ่งที่จะเปลี่ยน</h4>
              <ul>{rec.impact.willChange.map((t, i) => <li key={i}>{t}</li>)}</ul>
            </div>
            <div className="box wont">
              <h4>🔒 สิ่งที่จะไม่เปลี่ยน</h4>
              <ul>{rec.impact.wontChange.map((t, i) => <li key={i}>{t}</li>)}</ul>
            </div>
          </div>
          <div className="row" style={{ marginTop: 18 }}>
            <button className="btn line" onClick={() => setStep(0)}>ย้อนกลับ</button>
            <button className="btn" onClick={() => setStep(2)}>ยืนยันตัวตนและส่งคำขอ →</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <h1>ยืนยันตัวตน</h1>
          <p className="sub">เราส่งรหัส OTP ไปที่เบอร์ 08x-xxx-1234 (เดโม: พิมพ์เลขอะไรก็ได้ 6 หลัก)</p>
          <input className="otp-input" maxLength={6} value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} placeholder="______" />
          {err && <p style={{ color: 'var(--red)' }}>{err}</p>}
          <div className="row" style={{ marginTop: 18 }}>
            <button className="btn line" onClick={() => setStep(1)}>ย้อนกลับ</button>
            <button className="btn green" disabled={otp.length < 4 || busy} onClick={submit}>
              {busy ? 'กำลังส่ง…' : 'ส่งคำขอ ✓'}
            </button>
          </div>
        </div>
      )}

      {step === 3 && caseData && (
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48 }}>🎉</div>
          <h1>ส่งคำขอเรียบร้อย!</h1>
          <p>หมายเลขคำขอของคุณคือ</p>
          <p className="caseid" style={{ fontSize: 26, color: 'var(--brand)' }}>{caseData.id}</p>
          <p className="sub">ระบบส่งงานไปยัง: {caseData.routedTo.join(' · ')}</p>
          <div className="row" style={{ justifyContent: 'center', marginTop: 18 }}>
            <button className="btn" onClick={() => nav(`/portal/track/${caseData.id}`)}>ติดตามคำขอ 📦</button>
            <button className="btn line" onClick={() => nav('/portal')}>กลับหน้าแรก</button>
          </div>
        </div>
      )}

      {err && step !== 2 && <p style={{ color: 'var(--red)' }}>{err}</p>}
    </div>
  );
}

function Stepper({ step }) {
  const labels = ['สิทธิที่แนะนำ', 'ผลกระทบ', 'ยืนยันตัวตน', 'เสร็จสิ้น'];
  return (
    <div className="row" style={{ margin: '6px 0 20px', gap: 8 }}>
      {labels.map((l, i) => (
        <span key={i} className={`pill ${i <= step ? 'st-completed' : 'tag-req'}`}>
          {i + 1}. {l}
        </span>
      ))}
    </div>
  );
}
