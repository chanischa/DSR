// MyPrivacy Hub — API routes
import express from 'express';
import {
  STAGES, RIGHTS, SITUATIONS, WIZARD_RULES, GUIDED, IMPACT,
  routeRequest, RESPONSE_DAYS, subjects, dataMap, consents,
  requests, auditLog, nextCaseId,
} from './data.js';

const router = express.Router();
const DEMO_SUBJECT = subjects[0];

function log(caseId, actor, event) {
  auditLog.push({ at: new Date().toISOString(), caseId, actor, event });
}

// --- Reference / wizard -----------------------------------------------------
router.get('/meta', (req, res) => res.json({ stages: STAGES, rights: RIGHTS }));

router.get('/situations', (req, res) => res.json(SITUATIONS));

router.get('/guided', (req, res) => res.json(GUIDED));

router.post('/wizard/recommend', (req, res) => {
  const { situationId, right } = req.body || {};
  const chosen = right || WIZARD_RULES[situationId];
  if (!chosen || !RIGHTS[chosen]) {
    return res.status(400).json({ error: 'ไม่พบสิทธิที่แนะนำ', guided: GUIDED });
  }
  res.json({
    right: RIGHTS[chosen],
    impact: IMPACT[chosen],
    disclaimer: 'คำแนะนำนี้เป็นเพียงแนวทางเบื้องต้น องค์กรจะตรวจสอบตามกฎหมายก่อนดำเนินการ',
  });
});

router.get('/impact/:right', (req, res) => {
  const i = IMPACT[req.params.right];
  if (!i) return res.status(404).json({ error: 'not found' });
  res.json(i);
});

// --- Data subject -----------------------------------------------------------
router.get('/me', (req, res) => res.json(DEMO_SUBJECT));
router.get('/me/data-map', (req, res) => res.json(dataMap));
router.get('/me/consents', (req, res) =>
  res.json(consents.filter((c) => c.subjectId === DEMO_SUBJECT.id)));

router.post('/me/consents/:id/withdraw', (req, res) => {
  const c = consents.find((x) => x.id === req.params.id);
  if (!c) return res.status(404).json({ error: 'not found' });
  if (c.required) return res.status(400).json({ error: 'ไม่สามารถถอนความยินยอมที่จำเป็นต่อบริการได้' });
  c.status = 'withdrawn';
  c.history.push({ at: new Date().toISOString(), action: 'withdrawn' });
  log('-', DEMO_SUBJECT.name, `Withdrew consent: ${c.purpose}`);
  res.json(c);
});

// --- Requests ---------------------------------------------------------------
router.get('/requests', (req, res) => {
  const { subjectId } = req.query;
  const list = subjectId ? requests.filter((r) => r.subjectId === subjectId) : requests;
  res.json(list);
});

router.get('/requests/:id', (req, res) => {
  const r = requests.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ error: 'not found' });
  res.json({ ...r, stages: STAGES });
});

router.post('/requests', (req, res) => {
  const { right, situation, channel = 'web', scope } = req.body || {};
  if (!RIGHTS[right]) return res.status(400).json({ error: 'invalid right' });
  const now = new Date();
  const due = new Date(now.getTime() + RESPONSE_DAYS * 86400000);
  const routedTo = routeRequest(right);
  const request = {
    id: nextCaseId(),
    subjectId: DEMO_SUBJECT.id,
    subjectName: DEMO_SUBJECT.name,
    right,
    situation: situation || '',
    scope: scope || null,
    channel,
    status: 'submitted',
    createdAt: now.toISOString(),
    dueAt: due.toISOString(),
    routedTo,
    tasks: routedTo.map((owner) => ({ owner, status: 'pending', note: '' })),
    decision: null,
    verified: false,
    timeline: [{ stage: 'submitted', at: now.toISOString(), by: channel }],
  };
  requests.unshift(request);
  log(request.id, DEMO_SUBJECT.name, `Case created (${right}) via ${channel}, routed to ${routedTo.join(', ')}`);
  res.status(201).json(request);
});

router.post('/requests/:id/verify', (req, res) => {
  const r = requests.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ error: 'not found' });
  // mock OTP: accept any 6-digit code
  const { otp } = req.body || {};
  if (!otp || String(otp).length < 4) return res.status(400).json({ error: 'invalid OTP' });
  r.verified = true;
  if (r.status === 'submitted') {
    r.status = 'verified';
    r.timeline.push({ stage: 'verified', at: new Date().toISOString(), by: 'System (OTP)' });
  }
  log(r.id, DEMO_SUBJECT.name, 'Identity verified via OTP');
  res.json(r);
});

// --- DPO --------------------------------------------------------------------
router.get('/dpo/queue', (req, res) => {
  const { status } = req.query;
  const list = status ? requests.filter((r) => r.status === status) : requests;
  res.json(list.map((r) => ({
    id: r.id, subjectName: r.subjectName, right: r.right, channel: r.channel,
    status: r.status, createdAt: r.createdAt, dueAt: r.dueAt, routedTo: r.routedTo,
  })));
});

const ORDER = STAGES.map((s) => s.key);
router.post('/dpo/requests/:id/advance', (req, res) => {
  const r = requests.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ error: 'not found' });
  const idx = ORDER.indexOf(r.status);
  if (idx < ORDER.length - 1) {
    r.status = ORDER[idx + 1];
    r.timeline.push({ stage: r.status, at: new Date().toISOString(), by: req.body?.by || 'DPO' });
    log(r.id, req.body?.by || 'DPO', `Advanced to ${r.status}`);
  }
  res.json(r);
});

router.post('/dpo/requests/:id/decision', (req, res) => {
  const r = requests.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ error: 'not found' });
  const { type, reason, decidedBy = 'DPO' } = req.body || {};
  const valid = ['approve', 'partial', 'reject', 'more_info'];
  if (!valid.includes(type)) return res.status(400).json({ error: 'invalid decision' });
  r.decision = { type, reason: reason || '', decidedBy, decidedAt: new Date().toISOString() };
  if (type === 'approve' || type === 'partial') {
    r.status = 'completed';
    r.timeline.push({ stage: 'completed', at: new Date().toISOString(), by: decidedBy });
  }
  log(r.id, decidedBy, `Decision: ${type}${reason ? ' — ' + reason : ''}`);
  res.json(r);
});

router.get('/audit', (req, res) => {
  const { caseId } = req.query;
  const list = caseId ? auditLog.filter((a) => a.caseId === caseId) : auditLog;
  res.json([...list].reverse());
});

export default router;
