/*
This is a placeholder serverless route example.
Install 'razorpay' on server if you plan to use it:
npm i razorpay
Then set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in env.
*/
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { amount, receipt } = req.body;
  // TODO: create order via Razorpay SDK and return order id
  return res.status(200).json({ ok: true, order: { id: 'order_test_123' } });
}
