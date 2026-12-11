const { ACTIVE, stripe, planFromItems, send, readBody } = require('./_stripe');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const { email } = readBody(req);
  const raw = String(email || '').trim();
  if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(raw) || raw.length > 200) return send(res, 400, { error: 'Please enter a valid email' });
  const variants = Array.from(new Set([raw, raw.toLowerCase()]));
  try {
    for (const v of variants) {
      const customers = await stripe('/v1/customers?limit=10&email=' + encodeURIComponent(v));
      for (const c of (customers && customers.data) || []) {
        const subs = await stripe('/v1/subscriptions?limit=10&status=all&customer=' + encodeURIComponent(c.id));
        const sub = ((subs && subs.data) || []).find(function (x) { return ACTIVE.includes(x.status); });
        if (sub) return send(res, 200, { active: true, plan: planFromItems(sub.items && sub.items.data), subscriptionId: sub.id });
      }
    }
    return send(res, 200, { active: false });
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
