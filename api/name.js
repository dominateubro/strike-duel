// Strike Duel commentator: says the player's name inside a fixed set of lines (it never speaks free text).
// Each name + line is made once with ElevenLabs, then Vercel's CDN keeps serving that same audio, so there is no database to fill up.
const isCleanName = require('./_clean.js');
const LINES = {
  up:      ['{n}, you are up!', 'Here comes {n}!'],
  strike:  ['{n} with the strike!', 'Strike for {n}!'],
  double:  ['{n} doubles up!'],
  turkey:  ['Turkey! {n} is cooking!'],
  hambone: ['Hambone! {n} cannot miss!'],
  spare:   ['Nice spare, {n}.'],
  split:   ['Ooh, a split for {n}.'],
  convert: ['{n} picks up the split!'],
  gutter:  ['Oh, {n}... right in the gutter.'],
  win:     ['{n} wins it!'],
  lose:    ['Tough one, {n}. Run it back.'],
  welcome: ['Welcome to the lanes, {n}!']
};
const VOICES = ['lXyLz3Gu0YqdG8RfvIyZ', 'DduhIyyKkOosbP8VefhP'];   // the game's commentator; arena announcer as a backup
const MODELS = ['eleven_v3', 'eleven_multilingual_v2'];

module.exports = async (req, res) => {
  const q = req.query || {};
  const name = String(q.n || '').trim().replace(/\s+/g, ' ');
  const key = String(q.k || ''), v = Math.max(0, Math.min(1, parseInt(q.v || '0', 10) || 0));
  const set = LINES[key];
  if (!set || !isCleanName(name)) { res.status(400).json({ error: 'not allowed' }); return; }
  const text = set[Math.min(v, set.length - 1)].replace('{n}', name);
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) { res.status(503).json({ error: 'voice not set up' }); return; }
  let last = '';
  for (const voice of VOICES) for (const model of MODELS) {
    try {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_96`, {
        method: 'POST', headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify({ text, model_id: model, voice_settings: { stability: 0.35, similarity_boost: 0.8, style: 0.6, use_speaker_boost: true } })
      });
      if (!r.ok) { last = r.status + ' ' + (await r.text()).slice(0, 120); if (r.status === 401 || r.status === 402 || r.status === 429) break; continue; }
      const buf = Buffer.from(await r.arrayBuffer());
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable');
      res.status(200).send(buf); return;
    } catch (e) { last = String(e).slice(0, 120); }
  }
  res.setHeader('Cache-Control', 'no-store');
  res.status(503).json({ error: 'voice unavailable', detail: last.replace(/sk_[A-Za-z0-9]+/g, '') });
};
