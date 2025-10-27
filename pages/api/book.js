export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const booking = req.body;
  console.log('New booking', booking);
  // TODO: persist to DB and send confirmation email
  return res.status(200).json({ ok: true, message: 'Booking received (test).' });
}
