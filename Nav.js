import Link from 'next/link';

export default function Nav() {
  return (
    <header className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 md:px-10 flex items-center justify-between h-24">
        <Link href="/" className="font-display text-lg tracking-wide">
          Breathe
        </Link>
        <nav className="flex items-center gap-10 text-xs uppercase tracking-widest2 text-ink/70">
          <Link href="/workshops" className="hover:text-ink transition-colors">
            Sessions
          </Link>
          <Link href="/blog" className="hover:text-ink transition-colors">
            Journal
          </Link>
          <Link href="/workshops" className="hover:text-ink transition-colors border-b border-ink/30 pb-0.5">
            Book
          </Link>
        </nav>
      </div>
    </header>
  );
}
