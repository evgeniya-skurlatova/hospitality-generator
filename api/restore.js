const { ACTIVE, paddle, planFromItems, send, readBody } = require('./_paddle');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const { email } = readBody(req);
  const raw = String(email || '').trim();
  if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(raw) || raw.length > 200) return send(res, 400, { error: 'Please enter a valid email' });
  const variants = Array.from(new Set([raw, raw.toLowerCase()]));
  try {
    const customers = await paddle('/customers?email=' + variants.map(encodeURIComponent).join(','));
    for (const c of customers || []) {
      const subs = await paddle('/subscriptions?customer_id=' + encodeURIComponent(c.id) + '&status=' + ACTIVE.join(','));
      const sub = (subs || [])[0];
      if (sub) return send(res, 200, { active: true, plan: planFromItems(sub.items), subscriptionId: sub.id });
    }
    return send(res, 200, { active: false });
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
