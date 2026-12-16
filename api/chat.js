/* api/chat.js — signed-in users only; the server sets the model, limits and prompt. */

const SUPABASE_URL  = 'https://aohagyyptppnoqnxujod.supabase.co';
// Public anon key, the same one shipped to every browser in js/db.js. Not a secret.
const SUPABASE_ANON = process.env.SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFvaGFneXlwdHBwbm9xbnh1am9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyMzU5MTUsImV4cCI6MjA5NDgxMTkxNX0.q86wEdRSUqOn3OHHxcFRR0mLWUc_ebZJgTU5f63vv54';
const ALLOWED_ORIGIN = 'https://www.unfinishedafter.com';
const MODEL = 'claude-haiku-4-5-20251001';
const MAX_TOKENS = 400;
const MAX_MESSAGES = 40;
const MAX_CHARS = 4000;
const PER_HOUR = 30; // best effort: counted per server instance

const SYSTEM =
  'You are the conversational guide inside "Unfinished, After Hours," a burnout support platform.' +
  ' Help people unpack feelings — not fix them. Reflect, ask, sit with them.' +
  ' Keep responses to 2–4 sentences. Always end with exactly one question.' +
  ' Validate first, then explore gently. Mirror their exact words back.' +
  ' No advice, no lists, no headers, no affirmations, no silver linings.' +
  ' If they mention self-harm or crisis: warmth first, then share 988 and Crisis Text Line (text HOME to 741741).' +
  ' Tone: honest, warm, unhurried.';

const recent = new Map(); // userId -> array of timestamps

async function getUserId(token) {
  if (!token || !SUPABASE_ANON) return null;
  const r = await fetch(SUPABASE_URL + '/auth/v1/user', {
    headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + token },
  });
  if (!r.ok) return null;
  const u = await r.json();
  return u && u.id ? u.id : null;
}

function overLimit(userId) {
  const now = Date.now();
  const list = (recent.get(userId) || []).filter((t) => now - t < 3600000);
  list.push(now);
  recent.set(userId, list);
  return list.length > PER_HOUR;
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Vary', 'Origin');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  let userId = null;
  try { userId = await getUserId(token); } catch (e) { console.error('Auth check failed'); }
  if (!userId) return res.status(401).json({ error: 'Please sign in to use the conversation.' });
  if (overLimit(userId)) return res.status(429).json({ error: 'Let’s pause for a bit. Try again later.' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { return res.status(400).json({ error: 'Invalid JSON body' }); }
  }
  const messages = body && body.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return res.status(400).json({ error: 'Invalid conversation' });
  }
  const clean = [];
  for (const m of messages) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string') {
      return res.status(400).json({ error: 'Invalid message' });
    }
    clean.push({ role: m.role, content: m.content.slice(0, MAX_CHARS) });
  }
  if (clean[clean.length - 1].role !== 'user') return res.status(400).json({ error: 'Invalid conversation' });

  // Optional quiz profile label, kept short so it can't carry instructions.
  const profile = typeof body.profile === 'string' ? body.profile.replace(/[^\w\s,'-]/g, '').slice(0, 60) : '';
  const system = profile ? SYSTEM + ' User profile: "' + profile + '".' : SYSTEM;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({ model: MODEL, max_tokens: MAX_TOKENS, system, messages: clean }),
    });
    const data = await response.json();
    if (!response.ok) {
      console.error('Anthropic API error', response.status); // no message text in logs
      return res.status(502).json({ error: 'The guide is unavailable right now.' });
    }
    return res.status(200).json({ content: data.content });
  } catch (err) {
    console.error('Proxy fetch error');
    return res.status(500).json({ error: 'Internal server error' });
  }
};
