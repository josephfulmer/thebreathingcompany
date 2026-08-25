import Link from 'next/link';
import db from '@/lib/db';
import BreathingCircle from '@/components/BreathingCircle';

export const dynamic = 'force-dynamic';

const OFFERINGS = [
  {
    category: 'intro',
    label: 'Free',
    title: 'Intro Session',
    description:
      'A short, no-cost introduction to Conscious Connected Breathing — for anyone curious but not yet sure it\u2019s for them.',
  },
  {
    category: 'private',
    label: '1:1',
    title: 'Private Session',
    description:
      'One-on-one, paced entirely to you. Well suited to first-timers who want closer guidance, or anyone working through something specific.',
  },
  {
    category: 'group',
    label: 'Group',
    title: 'Group CCB Journey',
    description:
      'The full circular-breathing journey, held in a small group with music and guidance. Our flagship offering.',
  },
];

function formatDate(d) {
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function HomePage() {
  const nextByCategory = db
    .prepare(
      `SELECT category, MIN(date) as next_date FROM workshops
       WHERE date >= date('now') GROUP BY category`
    )
    .all()
    .reduce((acc, row) => ({ ...acc, [row.category]: row.next_date }), {});

  const posts = db
    .prepare(`SELECT * FROM blog_posts WHERE published = 1 ORDER BY published_at DESC LIMIT 2`)
    .all();

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 md:px-10 pt-6 pb-24 md:pb-32">
        <div className="grid md:grid-cols-12 gap-y-12 gap-x-8 items-end">
          <div className="md:col-span-8">
            <p className="text-xs uppercase tracking-widest2 text-ink/50 mb-8">
              Conscious Connected Breathing
            </p>
            <h1 className="font-display font-normal text-[2.75rem] md:text-6xl leading-[1.08] max-w-2xl">
              A practice built on one continuous breath, not a hundred small fixes.
            </h1>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <BreathingCircle />
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-12 gap-y-6 gap-x-8">
          <p className="md:col-span-5 md:col-start-1 text-ink/70 leading-relaxed">
            Breathwork sessions and a small group journey, held with care and
            without spectacle. Start with a free introduction, or come
            straight to a private or group session.
          </p>
          <div className="md:col-span-4 md:col-start-9 flex md:justify-end items-start">
            <Link
              href="/workshops"
              className="text-sm uppercase tracking-widest2 border-b border-ink/40 pb-1 hover:border-ink transition-colors"
            >
              View the calendar
            </Link>
          </div>
        </div>
      </section>

      {/* Three offerings */}
      <section className="border-t border-ink/10">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink/10">
            {OFFERINGS.map((o) => (
              <div key={o.category} className="py-14 md:px-10 first:md:pl-0 last:md:pr-0">
                <p className="text-xs uppercase tracking-widest2 text-moss mb-6">{o.label}</p>
                <h2 className="font-display text-2xl mb-4">{o.title}</h2>
                <p className="text-sm text-ink/60 leading-relaxed mb-8">{o.description}</p>
                <div className="flex items-center justify-between text-xs uppercase tracking-widest2">
                  <span className="text-ink/40">
                    {nextByCategory[o.category]
                      ? `Next: ${formatDate(nextByCategory[o.category])}`
                      : 'By request'}
                  </span>
                  <Link
                    href={`/workshops#${o.category}`}
                    className="border-b border-ink/30 pb-0.5 hover:border-ink transition-colors"
                  >
                    Book
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest posts */}
      {posts.length > 0 && (
        <section className="border-t border-ink/10 mt-24">
          <div className="mx-auto max-w-6xl px-6 md:px-10 py-24">
            <div className="flex items-baseline justify-between mb-12">
              <h2 className="font-display text-2xl">From the journal</h2>
              <Link href="/blog" className="text-xs uppercase tracking-widest2 border-b border-ink/30 pb-0.5 hover:border-ink transition-colors">
                Read more
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              {posts.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group block">
                  <h3 className="font-display text-xl mb-3 group-hover:text-moss transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-ink/60 leading-relaxed">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
