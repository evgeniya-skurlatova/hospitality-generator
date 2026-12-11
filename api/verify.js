const { ACTIVE, stripe, planFromItems, send, readBody } = require('./_stripe');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const { sessionId } = readBody(req);
  if (!/^cs_(live|test)_[A-Za-z0-9]{10,200}$/.test(sessionId || '')) return send(res, 400, { error: 'Invalid session' });
  try {
    const s = await stripe('/v1/checkout/sessions/' + sessionId + '?expand[]=line_items&expand[]=subscription');
    if (!s || s.status !== 'complete' || !['paid', 'no_payment_required'].includes(s.payment_status)) {
      return send(res, 402, { error: 'Payment not completed yet' });
    }
    const plan = planFromItems(s.line_items && s.line_items.data);
    if (!plan) return send(res, 400, { error: 'Unknown plan' });
    const sub = s.subscription;
    if (!sub || !ACTIVE.includes(sub.status)) return send(res, 402, { error: 'Subscription is not active' });
    return send(res, 200, { plan, subscriptionId: sub.id });
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
