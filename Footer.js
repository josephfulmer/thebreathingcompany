export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-12 flex flex-col sm:flex-row justify-between gap-4 text-xs uppercase tracking-widest2 text-ink/50">
        <p>&copy; {new Date().getFullYear()} Breathe</p>
        <a href="/admin" className="hover:text-ink transition-colors">
          Admin
        </a>
      </div>
    </footer>
  );
}
