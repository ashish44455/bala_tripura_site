/*
Placeholder Stripe session creator.
npm i stripe
Set STRIPE_SECRET_KEY in env.
*/
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { amount } = req.body;
  // TODO: create stripe session server-side and return session id
  return res.status(200).json({ ok: true, session: { id: 'cs_test_123' } });
}
