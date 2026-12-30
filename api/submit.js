// POST /api/submit: emails a student's free-check request (profile, goal and an optional CV) to the ScholarBridge inbox.
//
// Settings, set in Vercel (Project, Settings, Environment Variables), never in this file:
//   SMTP_USER  the mailbox that sends, e.g. contact@f2yapps.com
//   SMTP_PASS  that mailbox's password
//   MAIL_TO    where applications go (defaults to SMTP_USER)
//   SMTP_HOST  defaults to mail.privateemail.com (Namecheap Private Email)
//   SMTP_PORT  defaults to 465
import Busboy from 'busboy';
import nodemailer from 'nodemailer';

const MAX_TOTAL = 4 * 1024 * 1024;          // Vercel accepts about 4.5 MB per request
const MAX_FILES = 3;
const OK_TYPES = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png' };
const SLOTS = { cv: 'CV' };   // no passport copies: they are not needed for advice
const FIELDS = ['name', 'email', 'phone', 'citizenship', 'level', 'destination', 'degree', 'grade', 'work', 'english', 'start', 'message', 'lang', 'website', 'fit'];

const send = (res, code, body) => {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const oneLine = s => String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 200);

function parse(req) {
  return new Promise((resolve, reject) => {
    let bb;
    try {
      bb = Busboy({ headers: req.headers, limits: { fileSize: MAX_TOTAL, files: MAX_FILES, fields: 20, fieldSize: 4000 } });
    } catch (e) { return reject(Object.assign(new Error('Please send the form again.'), { code: 400 })); }
    const fields = {}, files = [];
    let total = 0, bad = null;
    bb.on('field', (k, v) => { if (FIELDS.includes(k)) fields[k] = v; });
    bb.on('file', (slot, stream, info) => {
      const chunks = [];
      const type = info.mimeType;
      if (!SLOTS[slot]) { bad = bad || 'Please reload the page and send the form again. We only need your CV, never a passport copy.'; stream.resume(); return; }
      if (!OK_TYPES[type]) { bad = bad || `Only PDF, JPG or PNG files are accepted (${oneLine(info.filename)}).`; stream.resume(); return; }
      stream.on('data', d => { total += d.length; if (total > MAX_TOTAL) bad = bad || 'Your files are over 4 MB in total.'; else chunks.push(d); });
      stream.on('limit', () => { bad = bad || 'Your files are over 4 MB in total.'; });
      stream.on('end', () => { if (!bad) files.push({ slot, filename: oneLine(info.filename) || `${slot}.${OK_TYPES[type]}`, contentType: type, content: Buffer.concat(chunks) }); });
    });
    bb.on('filesLimit', () => { bad = bad || `Please send at most ${MAX_FILES} files at a time.`; });
    bb.on('error', () => reject(Object.assign(new Error('Please send the form again.'), { code: 400 })));
    bb.on('close', () => bad ? reject(Object.assign(new Error(bad), { code: 413 })) : resolve({ fields, files }));
    req.pipe(bb);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  if (!/^multipart\/form-data/i.test(req.headers['content-type'] || '')) return send(res, 400, { error: 'Please send the form again.' });
  if (Number(req.headers['content-length'] || 0) > MAX_TOTAL + 256 * 1024) return send(res, 413, { error: 'Your files are over 4 MB in total.' });

  let data;
  try { data = await parse(req); } catch (e) { return send(res, e.code || 400, { error: e.message }); }
  const { fields, files } = data;

  if (fields.website) return send(res, 200, { ok: true });   // hidden field: filled only by spam bots

  const f = Object.fromEntries(FIELDS.map(k => [k, oneLine(fields[k])]));
  const message = String(fields.message || '').trim().slice(0, 3000);
  const fit = String(fields.fit || '').trim().slice(0, 3000);   // summary from the fit check, if the student came from /match/
  if (!f.name) return send(res, 400, { error: 'Please add your name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return send(res, 400, { error: 'Please add a valid email.' });

  const user = process.env.SMTP_USER, pass = process.env.SMTP_PASS;
  const to = process.env.MAIL_TO || user;
  const dry = process.env.MAIL_DRY_RUN === '1';
  if (!dry && (!user || !pass)) return send(res, 503, { error: 'Online submissions are not switched on yet. Please email us instead.' });

  const transport = dry ? nodemailer.createTransport({ jsonTransport: true }) : nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'mail.privateemail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user, pass }
  });

  const rows = [['Name', f.name], ['Email', f.email], ['WhatsApp / phone', f.phone], ['Passport', f.citizenship], ['Level', f.level],
    ['Where', f.destination], ['Last degree', f.degree], ['Grade', f.grade], ['Years of paid work', f.work], ['English', f.english], ['Start', f.start], ['Site language', f.lang]]
    .map(([k, v]) => [k, v || '-']);
  const docs = files.map(x => `${SLOTS[x.slot]}: ${x.filename}`);
  try {
    const info = await transport.sendMail({
      from: { name: 'ScholarBridge website', address: user || 'test@example.com' },
      to: to || 'test@example.com',
      replyTo: { name: f.name, address: f.email },
      subject: `${fit ? 'Free check request (from fit check)' : 'Free check request'}: ${f.name} (${f.level || 'level not set'}, ${f.citizenship || 'passport not set'})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\nWhat they want to study, and why:\n' + (message || '-') + (fit ? '\n\nFit check results:\n' + fit : '') + '\n\nDocuments attached:\n' + (docs.join('\n') || 'none') + '\n\nReply to this email to answer the student.',
      html: `<h2 style="font-family:Arial,sans-serif">New free check request</h2><table style="font-family:Arial,sans-serif;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('')}</table><p style="font-family:Arial,sans-serif"><b>What they want to study, and why</b><br>${esc(message || '-').replace(/\n/g, '<br>')}</p>${fit ? `<p style="font-family:Arial,sans-serif"><b>Fit check results</b><br>${esc(fit).replace(/\n/g, '<br>')}</p>` : ''}<p style="font-family:Arial,sans-serif"><b>Documents attached</b><br>${docs.map(esc).join('<br>') || 'none'}</p><p style="font-family:Arial,sans-serif;color:#555">Reply to this email to answer the student.</p>`,
      attachments: files.map(x => ({ filename: `${x.slot}-${x.filename}`, content: x.content, contentType: x.contentType }))
    });
    if (dry) console.log('DRY RUN', JSON.parse(info.message).subject, files.length, 'files');
    return send(res, 200, { ok: true });
  } catch (e) {
    console.error('mail failed', e && e.message);
    return send(res, 502, { error: 'We could not send your request just now. Please try again in a few minutes, or email contact@f2yapps.com.' });
  }
}
