// Paymob Payment Integration - Vercel Serverless Function
// This handles: Authentication → Order Creation → Payment Key Generation

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { amount_cents, items, billing_data } = req.body;

    if (!amount_cents || !billing_data) {
      return res.status(400).json({ error: 'Missing required fields: amount_cents, billing_data' });
    }

    const API_KEY = process.env.PAYMOB_API_KEY;
    const INTEGRATION_ID = parseInt(process.env.PAYMOB_INTEGRATION_ID);
    const IFRAME_ID = process.env.PAYMOB_IFRAME_ID;

    if (!API_KEY || !INTEGRATION_ID || !IFRAME_ID) {
      console.error('Missing Paymob environment variables');
      return res.status(500).json({ error: 'Payment configuration error' });
    }

    // ─── Step 1: Authentication ───
    const authResponse = await fetch('https://accept.paymob.com/api/auth/tokens', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ api_key: API_KEY }),
    });

    const authData = await authResponse.json();

    if (!authData.token) {
      console.error('Auth failed:', authData);
      return res.status(500).json({ error: 'Authentication failed' });
    }

    const authToken = authData.token;

    // ─── Step 2: Order Registration ───
    const orderResponse = await fetch('https://accept.paymob.com/api/ecommerce/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        auth_token: authToken,
        delivery_needed: false,
        amount_cents: amount_cents,
        currency: 'EGP',
        items: items || [],
      }),
    });

    const orderData = await orderResponse.json();

    if (!orderData.id) {
      console.error('Order creation failed:', orderData);
      return res.status(500).json({ error: 'Order creation failed' });
    }

    const orderId = orderData.id;

    // ─── Step 3: Payment Key Generation ───
    const paymentKeyResponse = await fetch('https://accept.paymob.com/api/acceptance/payment_keys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        auth_token: authToken,
        amount_cents: amount_cents,
        expiration: 3600,
        order_id: orderId,
        billing_data: {
          apartment: billing_data.apartment || "N/A",
          email: billing_data.email || "customer@harir.sa",
          floor: billing_data.floor || "N/A",
          first_name: billing_data.first_name || "Customer",
          street: billing_data.street || "N/A",
          building: billing_data.building || "N/A",
          phone_number: billing_data.phone_number || "01000000000",
          shipping_method: "N/A",
          postal_code: billing_data.postal_code || "00000",
          city: billing_data.city || "Cairo",
          country: billing_data.country || "EG",
          last_name: billing_data.last_name || "N/A",
          state: billing_data.state || "N/A",
        },
        currency: 'EGP',
        integration_id: INTEGRATION_ID,
        lock_order_when_paid: true,
      }),
    });

    const paymentKeyData = await paymentKeyResponse.json();

    if (!paymentKeyData.token) {
      console.error('Payment key generation failed:', paymentKeyData);
      return res.status(500).json({ error: 'Payment key generation failed' });
    }

    // ─── Return iframe URL with payment token ───
    const iframeUrl = `https://accept.paymob.com/api/acceptance/iframes/${IFRAME_ID}?payment_token=${paymentKeyData.token}`;

    return res.status(200).json({
      success: true,
      iframe_url: iframeUrl,
      payment_token: paymentKeyData.token,
      order_id: orderId,
    });

  } catch (error) {
    console.error('Payment processing error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
