export default function handler(req, res) {
  if (req.method === 'POST') {
    console.log('CSP report received:', JSON.stringify(req.body, null, 2));
    return res.status(204).end();
  }
  res.status(405).end(); // Method Not Allowed
}
