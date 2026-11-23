const { ACTIVE, paddle, planFromItems, send, readBody } = require('./_paddle');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const { subscriptionId } = readBody(req);
  if (!/^sub_[a-z0-9]{10,40}$/i.test(subscriptionId || '')) return send(res, 400, { error: 'Invalid subscription' });
  try {
    const sub = await paddle('/subscriptions/' + subscriptionId);
    if (!sub || !ACTIVE.includes(sub.status)) return send(res, 200, { active: false });
    return send(res, 200, { active: true, plan: planFromItems(sub.items), subscriptionId });
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
