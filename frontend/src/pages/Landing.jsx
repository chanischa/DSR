import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const nav = useNavigate();
  return (
    <div className="picker">
      <div className="inner">
        <h1>🔐 MyPrivacy Hub</h1>
        <p className="lead">
          เปลี่ยนสิทธิ PDPA จากภาษากฎหมายที่ซับซ้อน<br />
          ให้เป็นบริการดิจิทัลที่ทุกคนเข้าใจ ใช้งาน และติดตามได้จริง
        </p>
        <div className="cards">
          <div className="p" onClick={() => nav('/portal')}>
            <div className="ico">🙋</div>
            <h3>Data Subject Portal</h3>
            <p>สำหรับประชาชน / ลูกค้า — ดูข้อมูล ใช้สิทธิ จัดการ Consent และติดตามคำขอ</p>
          </div>
          <div className="p" onClick={() => nav('/dpo')}>
            <div className="ico">🛡️</div>
            <h3>DPO Operations Portal</h3>
            <p>สำหรับ DPO / Legal / เจ้าหน้าที่ — รับ ตรวจสอบ ส่งต่อ และดำเนินการคำขอ</p>
          </div>
        </div>
        <p className="journey">Understand → Decide → Request → Verify → Process → Track → Respond</p>
      </div>
    </div>
  );
}
