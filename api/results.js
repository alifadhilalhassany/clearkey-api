export default function handler(req, res) {
  const { keyid, key } = req.query;

  if (!keyid || !key) {
    return res.status(503).json({
      Status: "503",
      Content: "Validation Failed!",
      Reason: "Did not provide Key ID | Key or Key ID | Key isn't complete."
    });
  }

  function hexToBase64Url(hex) {
    try {
      const bytes = new Uint8Array(hex.match(/.{1,2}/g).map(b => parseInt(b, 16)));
      return Buffer.from(bytes).toString("base64").replace(/=+$/, '');
    } catch {
      return '';
    }
  }

  const finalKeyId64 = hexToBase64Url(keyid);
  const finalKey64 = hexToBase64Url(key);

  if (!finalKeyId64 || !finalKey64) {
    return res.status(503).json({
      Status: "503",
      Content: "Validation Failed!",
      Reason: "Invalid Key ID or Key format."
    });
  }

  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  return res.status(200).json({
    keys: [{ kty: "oct", k: finalKey64, kid: finalKeyId64 }],
    type: "temporary"
  });
}
