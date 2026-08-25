import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { isAuthed } from '@/lib/auth';

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function GET() {
  const workshops = db
    .prepare(
      `SELECT w.*,
        (SELECT COUNT(*) FROM bookings b WHERE b.workshop_id = w.id AND b.status = 'confirmed') as booked
       FROM workshops w
       ORDER BY date ASC, time ASC`
    )
    .all();
  return NextResponse.json({ workshops });
}

export async function POST(req) {
  if (!isAuthed(req.headers.get('cookie'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const { title, description, category, date, time, duration_minutes, location, capacity, price_cents } = body;

  if (!title || !description || !date || !time) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  let slug = slugify(title);
  const exists = db.prepare('SELECT id FROM workshops WHERE slug = ?').get(slug);
  if (exists) slug = `${slug}-${Date.now()}`;

  const stmt = db.prepare(`
    INSERT INTO workshops (title, slug, description, category, date, time, duration_minutes, location, capacity, price_cents)
    VALUES (@title, @slug, @description, @category, @date, @time, @duration_minutes, @location, @capacity, @price_cents)
  `);
  const result = stmt.run({
    title,
    slug,
    description,
    category: category || 'group',
    date,
    time,
    duration_minutes: duration_minutes || 90,
    location: location || 'Online',
    capacity: capacity || 12,
    price_cents: price_cents || 0,
  });

  const workshop = db.prepare('SELECT * FROM workshops WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json({ workshop }, { status: 201 });
}
