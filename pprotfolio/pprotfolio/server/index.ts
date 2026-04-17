import express from 'express';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
const tableName = process.env.SUPABASE_CONTACT_TABLE || 'contact_messages';

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables.');
}

const supabase = createClient(supabaseUrl, serviceRoleKey);

type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && (/^http:\/\/localhost:\d+$/.test(origin) || origin === frontendUrl)) {
    res.header('Access-Control-Allow-Origin', origin);
  } else {
    res.header('Access-Control-Allow-Origin', frontendUrl);
  }
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

const parsePayload = (body: unknown): ContactPayload | null => {
  if (!body || typeof body !== 'object') return null;
  const candidate = body as Partial<ContactPayload>;
  if (
    typeof candidate.name !== 'string' ||
    typeof candidate.email !== 'string' ||
    typeof candidate.subject !== 'string' ||
    typeof candidate.message !== 'string'
  ) {
    return null;
  }

  const payload: ContactPayload = {
    name: candidate.name.trim(),
    email: candidate.email.trim(),
    subject: candidate.subject.trim(),
    message: candidate.message.trim(),
  };

  if (!payload.name || !payload.email || !payload.subject || !payload.message) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return null;

  return payload;
};

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'portfolio-supabase-backend',
    table: tableName,
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/contact', async (req, res) => {
  const payload = parsePayload(req.body);
  if (!payload) {
    return res.status(400).json({ error: 'Invalid payload. Please send name, email, subject and message.' });
  }

  const { data, error } = await supabase
    .from(tableName)
    .insert(payload)
    .select('id')
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json({ ok: true, id: data.id });
});

app.get('/api/contact', async (_req, res) => {
  const { data, error } = await supabase
    .from(tableName)
    .select('id,name,email,subject,message,created_at')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json({
    count: data.length,
    messages: data.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      subject: String(row.subject),
      message: String(row.message),
      createdAt: String(row.created_at),
    })),
  });
});

app.listen(port, () => {
  console.log(`Supabase backend running on http://localhost:${port}`);
});
