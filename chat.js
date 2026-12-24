// Chạy trên server Vercel. Key lấy từ biến môi trường GEMINI_API_KEY.  
const MODEL = 'gemini-3.5-flash-lite';
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Chỉ hỗ trợ POST' } });
  }
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return res.status(500).json({ error: { message: 'Server chưa có GEMINI_API_KEY' } });
  }
  const { systemInstruction, contents } = req.body || {};
  if (!Array.isArray(contents) || JSON.stringify(req.body).length > 30000) {
    return res.status(400).json({ error: { message: 'Yêu cầu không hợp lệ hoặc quá dài' } });
  }
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ systemInstruction, contents })
      }
    );
    res.status(r.status).json(await r.json());
  } catch {
    res.status(502).json({ error: { message: 'Không gọi được Gemini' } });
  }
}