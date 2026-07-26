// MyPrivacy Hub — client-side data + logic (no backend required).
// This lets the app run fully in-browser (e.g. GitHub Pages static hosting).
// State is in-memory and resets on page reload — perfect for a demo.

export const STAGES = [
  { key: 'submitted', th: 'ส่งคำขอแล้ว' },
  { key: 'verified', th: 'ยืนยันตัวตนแล้ว' },
  { key: 'reviewing', th: 'อยู่ระหว่างตรวจสอบ' },
  { key: 'collecting', th: 'กำลังรวบรวมข้อมูล' },
  { key: 'preparing', th: 'กำลังจัดเตรียมคำตอบ' },
  { key: 'completed', th: 'ดำเนินการเสร็จสิ้น' },
];

export const RIGHT_LABEL = {
  access: 'ขอเข้าถึงข้อมูล',
  rectification: 'ขอแก้ไขข้อมูล',
  erasure: 'ขอลบข้อมูล',
  withdraw_consent: 'ถอนความยินยอม',
  objection: 'คัดค้านการใช้ข้อมูล',
  portability: 'ขอโอนย้ายข้อมูล',
};

const RIGHTS = {
  access: { key: 'access', title: 'สิทธิในการเข้าถึงข้อมูล (Right of Access)', plain: 'คุณสามารถขอดูหรือขอสำเนาข้อมูลส่วนบุคคลที่องค์กรจัดเก็บเกี่ยวกับคุณ' },
  rectification: { key: 'rectification', title: 'สิทธิในการแก้ไขข้อมูล (Right to Rectification)', plain: 'คุณสามารถขอให้องค์กรแก้ไขข้อมูลของคุณที่ไม่ถูกต้องหรือไม่เป็นปัจจุบัน' },
  erasure: { key: 'erasure', title: 'สิทธิในการลบข้อมูล (Right to Erasure)', plain: 'คุณสามารถขอให้องค์กรลบข้อมูลส่วนบุคคลของคุณ ภายใต้เงื่อนไขที่กฎหมายกำหนด' },
  withdraw_consent: { key: 'withdraw_consent', title: 'สิทธิในการถอนความยินยอม (Withdraw Consent)', plain: 'คุณสามารถถอนความยินยอมที่เคยให้ไว้ เช่น การรับข้อมูลการตลาด' },
  objection: { key: 'objection', title: 'สิทธิในการคัดค้าน (Right to Object)', plain: 'คุณสามารถคัดค้านการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลของคุณในบางกรณี' },
  portability: { key: 'portability', title: 'สิทธิในการโอนย้ายข้อมูล (Right to Data Portability)', plain: 'คุณสามารถขอรับข้อมูลในรูปแบบที่อ่านได้ด้วยเครื่อง หรือให้โอนไปยังผู้ควบคุมข้อมูลรายอื่น' },
};

const SITUATIONS = [
  { id: 's1', icon: '🔎', text: 'ฉันอยากรู้ว่าองค์กรมีข้อมูลอะไรของฉัน', right: 'access' },
  { id: 's2', icon: '✏️', text: 'ข้อมูลของฉันไม่ถูกต้อง', right: 'rectification' },
  { id: 's3', icon: '🔕', text: 'ฉันไม่ต้องการรับโฆษณาอีกแล้ว', right: 'withdraw_consent' },
  { id: 's4', icon: '🗑️', text: 'ฉันต้องการให้องค์กรลบข้อมูล', right: 'erasure' },
  { id: 's5', icon: '📦', text: 'ฉันต้องการย้ายข้อมูลไปที่อื่น', right: 'portability' },
  { id: 's6', icon: '🚫', text: 'ฉันไม่เห็นด้วยกับการใช้ข้อมูลของฉัน', right: 'objection' },
  { id: 's7', icon: '🤔', text: 'ฉันไม่แน่ใจว่าควรใช้สิทธิอะไร', right: null },
];

const IMPACT = {
  access: { willChange: ['คุณจะได้รับสำเนาข้อมูลส่วนบุคคลที่องค์กรจัดเก็บ', 'คุณจะเห็นวัตถุประสงค์การใช้ข้อมูลของคุณ'], wontChange: ['บริการหลักของคุณยังใช้งานได้ตามปกติ', 'ข้อมูลของคุณจะไม่ถูกลบหรือเปลี่ยนแปลง'] },
  rectification: { willChange: ['ข้อมูลที่ไม่ถูกต้องจะถูกแก้ไขในระบบที่เกี่ยวข้อง', 'องค์กรอาจแจ้งการแก้ไขไปยังผู้ที่เคยรับข้อมูลนั้น'], wontChange: ['ข้อมูลอื่นที่ถูกต้องอยู่แล้วจะไม่ถูกเปลี่ยน', 'บริการหลักยังใช้งานได้ตามปกติ'] },
  erasure: { willChange: ['ข้อมูลการตลาดของคุณสามารถถูกลบได้', 'บัญชีของคุณอาจไม่สามารถใช้งานต่อได้'], wontChange: ['ข้อมูลธุรกรรมบางรายการอาจต้องเก็บไว้ตามกฎหมาย', 'องค์กรอาจอนุมัติคำขอได้เพียงบางส่วน'] },
  withdraw_consent: { willChange: ['คุณจะหยุดรับ SMS, Email หรือ Push Notification ด้านการตลาด', 'ระบบจะออก Consent Receipt ฉบับใหม่ให้คุณ'], wontChange: ['การใช้บริการหลักของคุณจะไม่ได้รับผลกระทบ', 'อาจใช้เวลาเล็กน้อยในการอัปเดตทุกระบบ'] },
  objection: { willChange: ['องค์กรจะทบทวนและอาจหยุดการประมวลผลที่คุณคัดค้าน', 'คุณจะได้รับคำอธิบายผลการพิจารณา'], wontChange: ['การประมวลผลที่จำเป็นตามกฎหมายอาจยังดำเนินต่อ', 'บริการหลักอาจยังใช้งานได้'] },
  portability: { willChange: ['คุณจะได้รับข้อมูลในรูปแบบที่อ่านได้ด้วยเครื่อง (เช่น JSON/CSV)', 'ข้อมูลสามารถส่งต่อไปยังผู้ควบคุมข้อมูลรายอื่นได้'], wontChange: ['ข้อมูลต้นฉบับที่องค์กรจัดเก็บจะยังคงอยู่', 'บริการหลักยังใช้งานได้ตามปกติ'] },
};

const ROUTING = {
  access: ['CRM', 'Core System', 'Marketing'],
  rectification: ['CRM', 'Core System'],
  erasure: ['CRM', 'Marketing', 'Document Management'],
  withdraw_consent: ['Marketing'],
  objection: ['Marketing', 'CRM'],
  portability: ['CRM', 'Core System'],
};
const routeRequest = (right) => ROUTING[right] || ['CRM'];
const RESPONSE_DAYS = 30;

const subject = { id: 'u1', name: 'สมชาย ใจดี (Somchai)', email: 'somchai@example.com', phone: '08x-xxx-1234' };

let dataMap = [
  { id: 'd1', label: 'ข้อมูลประจำตัว', source: 'ตอนสมัครสมาชิก', purpose: 'ยืนยันตัวตน', sharedWith: 'หน่วยงานกำกับดูแล', retention: '10 ปี' },
  { id: 'd2', label: 'ข้อมูลติดต่อ', source: 'แบบฟอร์มสมัคร', purpose: 'ติดต่อและแจ้งเตือน', sharedWith: 'ผู้ให้บริการ SMS', retention: 'ตลอดการเป็นสมาชิก' },
  { id: 'd3', label: 'ข้อมูลธุรกรรม', source: 'การใช้บริการ', purpose: 'ให้บริการและบัญชี', sharedWith: 'ธนาคารพันธมิตร', retention: '10 ปีตามกฎหมาย' },
  { id: 'd4', label: 'ข้อมูลการใช้งาน', source: 'แอปพลิเคชัน', purpose: 'ปรับปรุงบริการ', sharedWith: 'ผู้ให้บริการวิเคราะห์', retention: '2 ปี' },
  { id: 'd5', label: 'ข้อมูลอุปกรณ์', source: 'การเข้าใช้งาน', purpose: 'ความปลอดภัย', sharedWith: '-', retention: '1 ปี' },
  { id: 'd6', label: 'ข้อมูลการตลาด', source: 'ความยินยอม', purpose: 'ส่งโปรโมชัน', sharedWith: 'แพลตฟอร์มโฆษณา', retention: 'จนกว่าจะถอนความยินยอม' },
];

let consents = [
  { id: 'c1', subjectId: 'u1', purpose: 'การใช้บริการหลัก', channel: 'สัญญาบริการ', status: 'granted', grantedAt: '2024-01-15', required: true, history: [{ at: '2024-01-15', action: 'granted' }] },
  { id: 'c2', subjectId: 'u1', purpose: 'การตลาดผ่าน Email', channel: 'เว็บไซต์', status: 'granted', grantedAt: '2024-01-15', required: false, history: [{ at: '2024-01-15', action: 'granted' }] },
  { id: 'c3', subjectId: 'u1', purpose: 'การตลาดผ่าน SMS', channel: 'แอปพลิเคชัน', status: 'granted', grantedAt: '2024-03-02', required: false, history: [{ at: '2024-03-02', action: 'granted' }] },
  { id: 'c4', subjectId: 'u1', purpose: 'แชร์ข้อมูลกับพันธมิตร', channel: 'สาขา', status: 'withdrawn', grantedAt: '2023-11-10', required: false, history: [{ at: '2023-11-10', action: 'granted' }, { at: '2025-06-01', action: 'withdrawn' }] },
];

let requests = [
  { id: 'DSR-2026-0142', subjectId: 'u1', subjectName: subject.name, right: 'withdraw_consent', situation: 'ฉันไม่ต้องการรับโฆษณาอีกแล้ว', channel: 'call_center', status: 'reviewing', createdAt: '2026-07-22T09:00:00.000Z', dueAt: '2026-08-21T09:00:00.000Z', routedTo: ['Marketing'], tasks: [{ owner: 'Marketing', status: 'in_progress', note: 'อัปเดต opt-out ทุกช่องทาง' }], decision: null, timeline: [{ stage: 'submitted', at: '2026-07-22T09:00:00.000Z', by: 'Call Center' }, { stage: 'verified', at: '2026-07-22T09:15:00.000Z', by: 'System (OTP)' }, { stage: 'reviewing', at: '2026-07-22T10:00:00.000Z', by: 'DPO' }] },
  { id: 'DSR-2026-0145', subjectId: 'u1', subjectName: subject.name, right: 'rectification', situation: 'ข้อมูลของฉันไม่ถูกต้อง', channel: 'web', status: 'collecting', createdAt: '2026-07-24T14:00:00.000Z', dueAt: '2026-08-23T14:00:00.000Z', routedTo: ['CRM', 'Core System'], tasks: [{ owner: 'CRM', status: 'done', note: 'แก้ที่อยู่แล้ว' }, { owner: 'Core System', status: 'in_progress', note: 'รอตรวจสอบ' }], decision: null, timeline: [{ stage: 'submitted', at: '2026-07-24T14:00:00.000Z', by: 'Web' }, { stage: 'verified', at: '2026-07-24T14:10:00.000Z', by: 'System (OTP)' }, { stage: 'reviewing', at: '2026-07-24T15:00:00.000Z', by: 'DPO' }, { stage: 'collecting', at: '2026-07-25T09:00:00.000Z', by: 'DPO' }] },
];

let auditLog = [
  { at: '2026-07-22T09:00:00.000Z', caseId: 'DSR-2026-0142', actor: 'Call Center', event: 'Case created from call center' },
  { at: '2026-07-24T14:00:00.000Z', caseId: 'DSR-2026-0145', actor: 'Web', event: 'Case created from web portal' },
];

let counter = 148;
const nextCaseId = () => `DSR-2026-0${counter++}`;
const log = (caseId, actor, event) => auditLog.push({ at: new Date().toISOString(), caseId, actor, event });
const ORDER = STAGES.map((s) => s.key);
const ok = (v) => Promise.resolve(v);
const fail = (msg) => Promise.reject(new Error(msg));

export const api = {
  situations: () => ok(SITUATIONS),

  recommend: ({ right, situationId } = {}) => {
    const chosen = right || (SITUATIONS.find((s) => s.id === situationId) || {}).right;
    if (!chosen || !RIGHTS[chosen]) return fail('ไม่พบสิทธิที่แนะนำ');
    return ok({
      right: RIGHTS[chosen],
      impact: IMPACT[chosen],
      disclaimer: 'คำแนะนำนี้เป็นเพียงแนวทางเบื้องต้น องค์กรจะตรวจสอบตามกฎหมายก่อนดำเนินการ',
    });
  },

  me: () => ok(subject),
  dataMap: () => ok(dataMap),
  consents: () => ok(consents.filter((c) => c.subjectId === subject.id)),

  withdrawConsent: (id) => {
    const c = consents.find((x) => x.id === id);
    if (!c) return fail('not found');
    if (c.required) return fail('ไม่สามารถถอนความยินยอมที่จำเป็นต่อบริการได้');
    c.status = 'withdrawn';
    c.history.push({ at: new Date().toISOString(), action: 'withdrawn' });
    log('-', subject.name, `Withdrew consent: ${c.purpose}`);
    return ok(c);
  },

  myRequests: (subjectId) => ok(requests.filter((r) => r.subjectId === subjectId)),

  request: (id) => {
    const r = requests.find((x) => x.id === id);
    if (!r) return fail('not found');
    return ok({ ...r, stages: STAGES });
  },

  createRequest: ({ right, situation, channel = 'web' } = {}) => {
    if (!RIGHTS[right]) return fail('invalid right');
    const now = new Date();
    const due = new Date(now.getTime() + RESPONSE_DAYS * 86400000);
    const routedTo = routeRequest(right);
    const request = {
      id: nextCaseId(), subjectId: subject.id, subjectName: subject.name,
      right, situation: situation || '', channel, status: 'submitted',
      createdAt: now.toISOString(), dueAt: due.toISOString(), routedTo,
      tasks: routedTo.map((owner) => ({ owner, status: 'pending', note: '' })),
      decision: null, verified: false,
      timeline: [{ stage: 'submitted', at: now.toISOString(), by: channel }],
    };
    requests.unshift(request);
    log(request.id, subject.name, `Case created (${right}) via ${channel}, routed to ${routedTo.join(', ')}`);
    return ok(request);
  },

  verify: (id, otp) => {
    const r = requests.find((x) => x.id === id);
    if (!r) return fail('not found');
    if (!otp || String(otp).length < 4) return fail('invalid OTP');
    r.verified = true;
    if (r.status === 'submitted') {
      r.status = 'verified';
      r.timeline.push({ stage: 'verified', at: new Date().toISOString(), by: 'System (OTP)' });
    }
    log(r.id, subject.name, 'Identity verified via OTP');
    return ok(r);
  },

  queue: (status) => {
    const list = status ? requests.filter((r) => r.status === status) : requests;
    return ok(list.map((r) => ({
      id: r.id, subjectName: r.subjectName, right: r.right, channel: r.channel,
      status: r.status, createdAt: r.createdAt, dueAt: r.dueAt, routedTo: r.routedTo,
    })));
  },

  advance: (id) => {
    const r = requests.find((x) => x.id === id);
    if (!r) return fail('not found');
    const idx = ORDER.indexOf(r.status);
    if (idx < ORDER.length - 1) {
      r.status = ORDER[idx + 1];
      r.timeline.push({ stage: r.status, at: new Date().toISOString(), by: 'DPO' });
      log(r.id, 'DPO', `Advanced to ${r.status}`);
    }
    return ok(r);
  },

  decision: (id, { type, reason, decidedBy = 'DPO' } = {}) => {
    const r = requests.find((x) => x.id === id);
    if (!r) return fail('not found');
    if (!['approve', 'partial', 'reject', 'more_info'].includes(type)) return fail('invalid decision');
    r.decision = { type, reason: reason || '', decidedBy, decidedAt: new Date().toISOString() };
    if (type === 'approve' || type === 'partial') {
      r.status = 'completed';
      r.timeline.push({ stage: 'completed', at: new Date().toISOString(), by: decidedBy });
    }
    log(r.id, decidedBy, `Decision: ${type}${reason ? ' — ' + reason : ''}`);
    return ok(r);
  },

  audit: (caseId) => {
    const list = caseId ? auditLog.filter((a) => a.caseId === caseId) : auditLog;
    return ok([...list].reverse());
  },
};
