// Tiny API client. Uses Vite proxy (/api → backend:4000).
const BASE = '/api';

async function req(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  situations: () => req('/situations'),
  recommend: (body) => req('/wizard/recommend', { method: 'POST', body: JSON.stringify(body) }),
  me: () => req('/me'),
  dataMap: () => req('/me/data-map'),
  consents: () => req('/me/consents'),
  withdrawConsent: (id) => req(`/me/consents/${id}/withdraw`, { method: 'POST' }),
  myRequests: (subjectId) => req(`/requests?subjectId=${subjectId}`),
  request: (id) => req(`/requests/${id}`),
  createRequest: (body) => req('/requests', { method: 'POST', body: JSON.stringify(body) }),
  verify: (id, otp) => req(`/requests/${id}/verify`, { method: 'POST', body: JSON.stringify({ otp }) }),
  // DPO
  queue: (status) => req(`/dpo/queue${status ? `?status=${status}` : ''}`),
  advance: (id) => req(`/dpo/requests/${id}/advance`, { method: 'POST', body: JSON.stringify({}) }),
  decision: (id, body) => req(`/dpo/requests/${id}/decision`, { method: 'POST', body: JSON.stringify(body) }),
  audit: (caseId) => req(`/audit${caseId ? `?caseId=${caseId}` : ''}`),
};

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
