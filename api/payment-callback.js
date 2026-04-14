// Paymob Transaction Callback - Vercel Serverless Function
// Handles the payment result callback from Paymob
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    // This is the redirect callback from Paymob iframe
    const { success, id, order, amount_cents, currency, hmac } = req.query;

    // Verify HMAC
    const HMAC_SECRET = process.env.PAYMOB_HMAC_SECRET;

    // Paymob HMAC concatenation order:
    const hmacData = [
      req.query.amount_cents,
      req.query.created_at,
      req.query.currency,
      req.query.error_occured,
      req.query.has_parent_transaction,
      req.query.id,
      req.query.integration_id,
      req.query.is_3d_secure,
      req.query.is_auth,
      req.query.is_capture,
      req.query.is_refunded,
      req.query.is_standalone_payment,
      req.query.is_voided,
      req.query.order,
      req.query.owner,
      req.query.pending,
      req.query['source_data.pan'],
      req.query['source_data.sub_type'],
      req.query['source_data.type'],
      req.query.success,
    ].join('');

    const calculatedHmac = crypto
      .createHmac('sha512', HMAC_SECRET)
      .update(hmacData)
      .digest('hex');

    const isValid = calculatedHmac === hmac;
    const isSuccess = req.query.success === 'true' && isValid;

    // Redirect to frontend with result
    const redirectUrl = isSuccess
      ? `/?payment=success&order_id=${order}&transaction_id=${id}`
      : `/?payment=failed&reason=${req.query.error_occured === 'true' ? 'error' : 'declined'}`;

    return res.redirect(302, redirectUrl);
  }

  if (req.method === 'POST') {
    // This is the server-to-server callback (Transaction processed callback)
    const { obj } = req.body;

    if (!obj) {
      return res.status(400).json({ error: 'Invalid callback data' });
    }

    const HMAC_SECRET = process.env.PAYMOB_HMAC_SECRET;

    // Verify HMAC from header
    const receivedHmac = req.query.hmac || req.headers['x-hmac'];

    const hmacData = [
      obj.amount_cents?.toString(),
      obj.created_at,
      obj.currency,
      obj.error_occured?.toString(),
      obj.has_parent_transaction?.toString(),
      obj.id?.toString(),
      obj.integration_id?.toString(),
      obj.is_3d_secure?.toString(),
      obj.is_auth?.toString(),
      obj.is_capture?.toString(),
      obj.is_refunded?.toString(),
      obj.is_standalone_payment?.toString(),
      obj.is_voided?.toString(),
      obj.order?.id?.toString(),
      obj.owner?.toString(),
      obj.pending?.toString(),
      obj.source_data?.pan,
      obj.source_data?.sub_type,
      obj.source_data?.type,
      obj.success?.toString(),
    ].join('');

    const calculatedHmac = crypto
      .createHmac('sha512', HMAC_SECRET)
      .update(hmacData)
      .digest('hex');

    if (calculatedHmac !== receivedHmac) {
      console.error('HMAC verification failed');
      return res.status(401).json({ error: 'Invalid HMAC' });
    }

    if (obj.success) {
      // Payment successful
      console.log('✅ Payment successful:', {
        transaction_id: obj.id,
        order_id: obj.order?.id,
        amount: obj.amount_cents / 100,
        currency: obj.currency,
      });

      // Here you would:
      // 1. Update order status in your database
      // 2. Send confirmation email/SMS
      // 3. Update inventory
    } else {
      // Payment failed
      console.log('❌ Payment failed:', {
        transaction_id: obj.id,
        error: obj.data?.message,
      });
    }

    return res.status(200).json({ received: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
