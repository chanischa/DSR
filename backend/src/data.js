// MyPrivacy Hub — seed data + business rules (in-memory)
// PDPA Hackathon 2026 · Track 2

// ---------------------------------------------------------------------------
// The 6 tracking stages (parcel-style)
// ---------------------------------------------------------------------------
export const STAGES = [
  { key: 'submitted', th: 'ส่งคำขอแล้ว', en: 'Submitted' },
  { key: 'verified', th: 'ยืนยันตัวตนแล้ว', en: 'Identity verified' },
  { key: 'reviewing', th: 'อยู่ระหว่างตรวจสอบ', en: 'Under review' },
  { key: 'collecting', th: 'กำลังรวบรวมข้อมูล', en: 'Collecting data' },
  { key: 'preparing', th: 'กำลังจัดเตรียมคำตอบ', en: 'Preparing response' },
  { key: 'completed', th: 'ดำเนินการเสร็จสิ้น', en: 'Completed' },
];

// ---------------------------------------------------------------------------
// Rights catalog (plain-language)
// ---------------------------------------------------------------------------
export const RIGHTS = {
  access: {
    key: 'access',
    title: 'สิทธิในการเข้าถึงข้อมูล (Right of Access)',
    plain: 'คุณสามารถขอดูหรือขอสำเนาข้อมูลส่วนบุคคลที่องค์กรจัดเก็บเกี่ยวกับคุณ',
  },
  rectification: {
    key: 'rectification',
    title: 'สิทธิในการแก้ไขข้อมูล (Right to Rectification)',
    plain: 'คุณสามารถขอให้องค์กรแก้ไขข้อมูลของคุณที่ไม่ถูกต้องหรือไม่เป็นปัจจุบัน',
  },
  erasure: {
    key: 'erasure',
    title: 'สิทธิในการลบข้อมูล (Right to Erasure)',
    plain: 'คุณสามารถขอให้องค์กรลบข้อมูลส่วนบุคคลของคุณ ภายใต้เงื่อนไขที่กฎหมายกำหนด',
  },
  withdraw_consent: {
    key: 'withdraw_consent',
    title: 'สิทธิในการถอนความยินยอม (Withdraw Consent)',
    plain: 'คุณสามารถถอนความยินยอมที่เคยให้ไว้ เช่น การรับข้อมูลการตลาด',
  },
  objection: {
    key: 'objection',
    title: 'สิทธิในการคัดค้าน (Right to Object)',
    plain: 'คุณสามารถคัดค้านการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลของคุณในบางกรณี',
  },
  portability: {
    key: 'portability',
    title: 'สิทธิในการโอนย้ายข้อมูล (Right to Data Portability)',
    plain: 'คุณสามารถขอรับข้อมูลในรูปแบบที่อ่านได้ด้วยเครื่อง หรือให้โอนไปยังผู้ควบคุมข้อมูลรายอื่น',
  },
};

// ---------------------------------------------------------------------------
// Situation cards (situation-first entry — no legal terms)
// ---------------------------------------------------------------------------
export const SITUATIONS = [
  { id: 's1', icon: '🔎', text: 'ฉันอยากรู้ว่าองค์กรมีข้อมูลอะไรของฉัน', right: 'access' },
  { id: 's2', icon: '✏️', text: 'ข้อมูลของฉันไม่ถูกต้อง', right: 'rectification' },
  { id: 's3', icon: '🔕', text: 'ฉันไม่ต้องการรับโฆษณาอีกแล้ว', right: 'withdraw_consent' },
  { id: 's4', icon: '🗑️', text: 'ฉันต้องการให้องค์กรลบข้อมูล', right: 'erasure' },
  { id: 's5', icon: '📦', text: 'ฉันต้องการย้ายข้อมูลไปที่อื่น', right: 'portability' },
  { id: 's6', icon: '🚫', text: 'ฉันไม่เห็นด้วยกับการใช้ข้อมูลของฉัน', right: 'objection' },
  { id: 's7', icon: '🤔', text: 'ฉันไม่แน่ใจว่าควรใช้สิทธิอะไร', right: null },
];

// Wizard rule table (extend freely)
export const WIZARD_RULES = SITUATIONS.reduce((m, s) => {
  if (s.right) m[s.id] = s.right;
  return m;
}, {});

// Guided Q&A for the "not sure" path
export const GUIDED = {
  question: 'สิ่งที่ใกล้เคียงกับความต้องการของคุณมากที่สุดคืออะไร?',
  options: [
    { text: 'อยากเห็นข้อมูลที่มี', right: 'access' },
    { text: 'ข้อมูลผิด อยากแก้', right: 'rectification' },
    { text: 'อยากให้หยุดใช้/ลบ', right: 'erasure' },
    { text: 'อยากหยุดการตลาด', right: 'withdraw_consent' },
  ],
};

// ---------------------------------------------------------------------------
// Impact engine — what will / won't change for each right
// ---------------------------------------------------------------------------
export const IMPACT = {
  access: {
    willChange: [
      'คุณจะได้รับสำเนาข้อมูลส่วนบุคคลที่องค์กรจัดเก็บ',
      'คุณจะเห็นวัตถุประสงค์การใช้ข้อมูลของคุณ',
    ],
    wontChange: [
      'บริการหลักของคุณยังใช้งานได้ตามปกติ',
      'ข้อมูลของคุณจะไม่ถูกลบหรือเปลี่ยนแปลง',
    ],
  },
  rectification: {
    willChange: [
      'ข้อมูลที่ไม่ถูกต้องจะถูกแก้ไขในระบบที่เกี่ยวข้อง',
      'องค์กรอาจแจ้งการแก้ไขไปยังผู้ที่เคยรับข้อมูลนั้น',
    ],
    wontChange: [
      'ข้อมูลอื่นที่ถูกต้องอยู่แล้วจะไม่ถูกเปลี่ยน',
      'บริการหลักยังใช้งานได้ตามปกติ',
    ],
  },
  erasure: {
    willChange: [
      'ข้อมูลการตลาดของคุณสามารถถูกลบได้',
      'บัญชีของคุณอาจไม่สามารถใช้งานต่อได้',
    ],
    wontChange: [
      'ข้อมูลธุรกรรมบางรายการอาจต้องเก็บไว้ตามกฎหมาย',
      'องค์กรอาจอนุมัติคำขอได้เพียงบางส่วน',
    ],
  },
  withdraw_consent: {
    willChange: [
      'คุณจะหยุดรับ SMS, Email หรือ Push Notification ด้านการตลาด',
      'ระบบจะออก Consent Receipt ฉบับใหม่ให้คุณ',
    ],
    wontChange: [
      'การใช้บริการหลักของคุณจะไม่ได้รับผลกระทบ',
      'อาจใช้เวลาเล็กน้อยในการอัปเดตทุกระบบ',
    ],
  },
  objection: {
    willChange: [
      'องค์กรจะทบทวนและอาจหยุดการประมวลผลที่คุณคัดค้าน',
      'คุณจะได้รับคำอธิบายผลการพิจารณา',
    ],
    wontChange: [
      'การประมวลผลที่จำเป็นตามกฎหมายอาจยังดำเนินต่อ',
      'บริการหลักอาจยังใช้งานได้',
    ],
  },
  portability: {
    willChange: [
      'คุณจะได้รับข้อมูลในรูปแบบที่อ่านได้ด้วยเครื่อง (เช่น JSON/CSV)',
      'ข้อมูลสามารถส่งต่อไปยังผู้ควบคุมข้อมูลรายอื่นได้',
    ],
    wontChange: [
      'ข้อมูลต้นฉบับที่องค์กรจัดเก็บจะยังคงอยู่',
      'บริการหลักยังใช้งานได้ตามปกติ',
    ],
  },
};

// ---------------------------------------------------------------------------
// Smart routing — which data owners handle each right
// ---------------------------------------------------------------------------
const ROUTING = {
  access: ['CRM', 'Core System', 'Marketing'],
  rectification: ['CRM', 'Core System'],
  erasure: ['CRM', 'Marketing', 'Document Management'],
  withdraw_consent: ['Marketing'],
  objection: ['Marketing', 'CRM'],
  portability: ['CRM', 'Core System'],
};
export function routeRequest(right) {
  return ROUTING[right] || ['CRM'];
}

// Statutory response window (days) — simplified for demo
export const RESPONSE_DAYS = 30;

// ---------------------------------------------------------------------------
// Seed subjects
// ---------------------------------------------------------------------------
export const subjects = [
  { id: 'u1', name: 'สมชาย ใจดี (Somchai)', email: 'somchai@example.com', phone: '08x-xxx-1234' },
];

// My Data Map for the demo subject
export const dataMap = [
  { id: 'd1', label: 'ข้อมูลประจำตัว', source: 'ตอนสมัครสมาชิก', purpose: 'ยืนยันตัวตน', sharedWith: 'หน่วยงานกำกับดูแล', retention: '10 ปี' },
  { id: 'd2', label: 'ข้อมูลติดต่อ', source: 'แบบฟอร์มสมัคร', purpose: 'ติดต่อและแจ้งเตือน', sharedWith: 'ผู้ให้บริการ SMS', retention: 'ตลอดการเป็นสมาชิก' },
  { id: 'd3', label: 'ข้อมูลธุรกรรม', source: 'การใช้บริการ', purpose: 'ให้บริการและบัญชี', sharedWith: 'ธนาคารพันธมิตร', retention: '10 ปีตามกฎหมาย' },
  { id: 'd4', label: 'ข้อมูลการใช้งาน', source: 'แอปพลิเคชัน', purpose: 'ปรับปรุงบริการ', sharedWith: 'ผู้ให้บริการวิเคราะห์', retention: '2 ปี' },
  { id: 'd5', label: 'ข้อมูลอุปกรณ์', source: 'การเข้าใช้งาน', purpose: 'ความปลอดภัย', sharedWith: '-', retention: '1 ปี' },
  { id: 'd6', label: 'ข้อมูลการตลาด', source: 'ความยินยอม', purpose: 'ส่งโปรโมชัน', sharedWith: 'แพลตฟอร์มโฆษณา', retention: 'จนกว่าจะถอนความยินยอม' },
];

// Consents for the demo subject
export const consents = [
  { id: 'c1', subjectId: 'u1', purpose: 'การใช้บริการหลัก', channel: 'สัญญาบริการ', status: 'granted', grantedAt: '2024-01-15', required: true, history: [{ at: '2024-01-15', action: 'granted' }] },
  { id: 'c2', subjectId: 'u1', purpose: 'การตลาดผ่าน Email', channel: 'เว็บไซต์', status: 'granted', grantedAt: '2024-01-15', required: false, history: [{ at: '2024-01-15', action: 'granted' }] },
  { id: 'c3', subjectId: 'u1', purpose: 'การตลาดผ่าน SMS', channel: 'แอปพลิเคชัน', status: 'granted', grantedAt: '2024-03-02', required: false, history: [{ at: '2024-03-02', action: 'granted' }] },
  { id: 'c4', subjectId: 'u1', purpose: 'แชร์ข้อมูลกับพันธมิตร', channel: 'สาขา', status: 'withdrawn', grantedAt: '2023-11-10', required: false, history: [{ at: '2023-11-10', action: 'granted' }, { at: '2025-06-01', action: 'withdrawn' }] },
];

// ---------------------------------------------------------------------------
// Seed requests (so the DPO queue isn't empty)
// ---------------------------------------------------------------------------
export const requests = [
  {
    id: 'DSR-2026-0142',
    subjectId: 'u1',
    subjectName: 'สมชาย ใจดี (Somchai)',
    right: 'withdraw_consent',
    situation: 'ฉันไม่ต้องการรับโฆษณาอีกแล้ว',
    channel: 'call_center',
    status: 'reviewing',
    createdAt: '2026-07-22T09:00:00.000Z',
    dueAt: '2026-08-21T09:00:00.000Z',
    routedTo: ['Marketing'],
    tasks: [{ owner: 'Marketing', status: 'in_progress', note: 'อัปเดต opt-out ทุกช่องทาง' }],
    decision: null,
    timeline: [
      { stage: 'submitted', at: '2026-07-22T09:00:00.000Z', by: 'Call Center' },
      { stage: 'verified', at: '2026-07-22T09:15:00.000Z', by: 'System (OTP)' },
      { stage: 'reviewing', at: '2026-07-22T10:00:00.000Z', by: 'DPO' },
    ],
  },
  {
    id: 'DSR-2026-0145',
    subjectId: 'u1',
    subjectName: 'สมชาย ใจดี (Somchai)',
    right: 'rectification',
    situation: 'ข้อมูลของฉันไม่ถูกต้อง',
    channel: 'web',
    status: 'collecting',
    createdAt: '2026-07-24T14:00:00.000Z',
    dueAt: '2026-08-23T14:00:00.000Z',
    routedTo: ['CRM', 'Core System'],
    tasks: [
      { owner: 'CRM', status: 'done', note: 'แก้ที่อยู่แล้ว' },
      { owner: 'Core System', status: 'in_progress', note: 'รอตรวจสอบ' },
    ],
    decision: null,
    timeline: [
      { stage: 'submitted', at: '2026-07-24T14:00:00.000Z', by: 'Web' },
      { stage: 'verified', at: '2026-07-24T14:10:00.000Z', by: 'System (OTP)' },
      { stage: 'reviewing', at: '2026-07-24T15:00:00.000Z', by: 'DPO' },
      { stage: 'collecting', at: '2026-07-25T09:00:00.000Z', by: 'DPO' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Audit log (append-only)
// ---------------------------------------------------------------------------
export const auditLog = [
  { at: '2026-07-22T09:00:00.000Z', caseId: 'DSR-2026-0142', actor: 'Call Center', event: 'Case created from call center' },
  { at: '2026-07-24T14:00:00.000Z', caseId: 'DSR-2026-0145', actor: 'Web', event: 'Case created from web portal' },
];

// Simple counter for new case IDs
let counter = 148;
export function nextCaseId() {
  return `DSR-2026-0${counter++}`;
}
