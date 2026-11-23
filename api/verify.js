const { ACTIVE, paddle, planFromItems, send, readBody } = require('./_paddle');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  const { transactionId } = readBody(req);
  if (!/^txn_[a-z0-9]{10,40}$/i.test(transactionId || '')) return send(res, 400, { error: 'Invalid transaction' });
  try {
    const txn = await paddle('/transactions/' + transactionId);
    if (!txn || !['paid', 'completed'].includes(txn.status)) return send(res, 402, { error: 'Payment not completed yet' });
    const plan = planFromItems(txn.items);
    if (!plan) return send(res, 400, { error: 'Unknown plan' });
    if (txn.subscription_id) {
      const sub = await paddle('/subscriptions/' + txn.subscription_id);
      if (!sub || !ACTIVE.includes(sub.status)) return send(res, 402, { error: 'Subscription is not active' });
    }
    return send(res, 200, { plan, subscriptionId: txn.subscription_id || null });
  } catch (e) {
    return send(res, e.status || 500, { error: e.message });
  }
};
