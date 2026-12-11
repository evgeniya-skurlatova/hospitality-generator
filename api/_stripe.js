const PLANS = {
  price_1UlJd9GcoWLvldEAHjQqZEz7: 'starter',
  price_1UlJiuGcoWLvldEA9wQzuGL3: 'pro'
};

const ACTIVE = ['active', 'trialing', 'past_due'];

async function stripe(path) {
  const key = process.env.STRIPE_API_KEY;
  if (!key) throw Object.assign(new Error('Server is not configured'), { status: 500 });
  const r = await fetch('https://api.stripe.com' + path, { headers: { Authorization: 'Bearer ' + key } });
  if (r.status === 404) return null;
  if (!r.ok) throw Object.assign(new Error('Payment provider error'), { status: 502 });
  return r.json();
}

function planFromItems(items) {
  for (const it of items || []) {
    const id = it.price && it.price.id;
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

module.exports = { PLANS, ACTIVE, stripe, planFromItems, send, readBody };
