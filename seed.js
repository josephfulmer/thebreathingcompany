/* Adds sample sessions across the three offering tiers (free intro,
   private, group CCB) and a blog post so the site has content right
   after setup. Safe to run more than once — it only inserts if the
   tables are empty. Run with: npm run seed */
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, 'app.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS workshops (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL, slug TEXT UNIQUE NOT NULL, description TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'group',
    date TEXT NOT NULL, time TEXT NOT NULL, duration_minutes INTEGER NOT NULL DEFAULT 90,
    location TEXT NOT NULL DEFAULT 'Online', capacity INTEGER NOT NULL DEFAULT 12,
    price_cents INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT, workshop_id INTEGER NOT NULL, name TEXT NOT NULL,
    email TEXT NOT NULL, phone TEXT, notes TEXT, status TEXT NOT NULL DEFAULT 'confirmed',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS blog_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, slug TEXT UNIQUE NOT NULL,
    excerpt TEXT NOT NULL DEFAULT '', content TEXT NOT NULL DEFAULT '',
    published INTEGER NOT NULL DEFAULT 1, published_at TEXT NOT NULL DEFAULT (datetime('now')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const cols = db.prepare(`PRAGMA table_info(workshops)`).all().map((c) => c.name);
if (!cols.includes('category')) {
  db.exec(`ALTER TABLE workshops ADD COLUMN category TEXT NOT NULL DEFAULT 'group'`);
}

const insertWorkshop = db.prepare(`
  INSERT INTO workshops (title, slug, description, category, date, time, duration_minutes, location, capacity, price_cents)
  VALUES (@title, @slug, @description, @category, @date, @time, @duration_minutes, @location, @capacity, @price_cents)
`);

const workshopCount = db.prepare('SELECT COUNT(*) c FROM workshops').get().c;
if (workshopCount === 0) {
  const inDays = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

  insertWorkshop.run({
    title: 'Free Intro to Conscious Connected Breathing',
    slug: 'free-intro-ccb',
    description:
      'A short, no-cost introduction to Conscious Connected Breathing.\nWe\'ll cover the basic pattern, why the "connected" part matters, and what a full session feels like — no experience needed.',
    category: 'intro',
    date: inDays(6),
    time: '9:00 AM',
    duration_minutes: 30,
    location: 'Online (link sent after booking)',
    capacity: 15,
    price_cents: 0,
  });

  insertWorkshop.run({
    title: 'Private CCB Session',
    slug: 'private-ccb-session',
    description:
      'One-on-one Conscious Connected Breathing, paced entirely to you.\nGood for first-timers who want closer guidance, or anyone returning to work through something specific. Includes a short check-in before and after.',
    category: 'private',
    date: inDays(9),
    time: '2:00 PM',
    duration_minutes: 60,
    location: 'Studio — 123 Willow St',
    capacity: 1,
    price_cents: 12000,
  });

  insertWorkshop.run({
    title: 'Group CCB Journey',
    slug: 'group-ccb-journey',
    description:
      'The full circular-breathing journey, held in a small group with music and guidance.\nComfortable clothes recommended. Not suitable if pregnant or with certain heart conditions — email with questions before booking.',
    category: 'group',
    date: inDays(14),
    time: '6:30 PM',
    duration_minutes: 90,
    location: 'Studio — 123 Willow St',
    capacity: 12,
    price_cents: 4500,
  });

  console.log('Seeded 3 sample sessions (intro, private, group).');
}

const postCount = db.prepare('SELECT COUNT(*) c FROM blog_posts').get().c;
if (postCount === 0) {
  db.prepare(`
    INSERT INTO blog_posts (title, slug, excerpt, content)
    VALUES (?, ?, ?, ?)
  `).run(
    'What makes breathing "connected"?',
    'what-makes-breathing-connected',
    'Conscious Connected Breathing drops the pause most of us breathe with. Here is why that one change matters.',
    `Most people breathe in three parts without noticing: inhale, a small pause, exhale, another small pause. Conscious Connected Breathing removes those pauses on purpose.

## Why remove the pause?

The pause is where the body defaults back to its normal, often shallow, pattern. Breathing in a continuous circle — inhale flowing straight into exhale — keeps you in an active, engaged state for the length of the session instead of resetting every few seconds.

## What it actually feels like

Sessions often move through a few phases: a settling period, an active phase where sensation builds, and an integration period at the end where the breath returns to normal and the effects of the session land.

If you haven't tried it, [the free intro session](/workshops#intro) is the lowest-friction way to feel it for yourself before booking a private or group session.`
  );
  console.log('Seeded 1 sample blog post.');
}

db.close();
