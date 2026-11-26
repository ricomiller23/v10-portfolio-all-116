export default async function handler(req, res) {
  const id = req.query.id;
  if (!id || typeof id !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(id)) {
    return res.status(400).json({ error: "bad_id", message: "Missing or invalid sync id." });
  }

  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;

  if (!kvUrl || !kvToken) {
    return res.status(503).json({ error: "unconfigured", message: "KV store not configured." });
  }

  const key = `drc_crm_${id}`;

  try {
    if (req.method === 'GET') {
      const response = await fetch(`${kvUrl}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${kvToken}` }
      });
      const data = await response.json();
      if (data && data.result) {
        const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
        return res.status(200).json({ data: parsed });
      }
      return res.status(200).json({ data: [] });
    } else if (req.method === 'POST') {
      const payload = req.body && req.body.data ? req.body.data : req.body;
      await fetch(`${kvUrl}/set/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${kvToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(typeof payload === 'string' ? payload : JSON.stringify(payload))
      });
      return res.status(200).json({ ok: true });
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end('Method Not Allowed');
    }
  } catch (err) {
    return res.status(500).json({ error: "server_error", message: err.message });
  }
}
