const PLANS = {
  pri_01m7kxr0g1d4akp00xtpbfrq2z: 'starter',
  pri_01m7kxw9p15jxevpa58h1xs1fc: 'pro',
  pri_01m7kxz0m9tmc8dyv8x97kgwrw: 'agency'
};

const ACTIVE = ['active', 'trialing', 'past_due'];

function base() {
  return process.env.PADDLE_ENV === 'sandbox' ? 'https://sandbox-api.paddle.com' : 'https://api.paddle.com';
}

async function paddle(path) {
  const key = process.env.PADDLE_API_KEY;
  if (!key) throw Object.assign(new Error('Server is not configured'), { status: 500 });
  const r = await fetch(base() + path, { headers: { Authorization: 'Bearer ' + key } });
  if (r.status === 404) return null;
  if (!r.ok) throw Object.assign(new Error('Payment provider error'), { status: 502 });
  const j = await r.json();
  return j.data;
}

function planFromItems(items) {
  for (const it of items || []) {
    const id = (it.price && it.price.id) || it.price_id;
    if (PLANS[id]) return PLANS[id];
  }
  return null;
}

function send(res, status, body) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(body);
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; }
}

module.exports = { PLANS, ACTIVE, paddle, planFromItems, send, readBody };
