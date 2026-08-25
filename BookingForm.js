'use client';

import { useState } from 'react';

export default function BookingForm({ workshop }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | done | error
  const [error, setError] = useState('');

  const spotsLeft = workshop.capacity - workshop.booked;

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workshop_id: workshop.id, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setStatus('done');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  if (spotsLeft <= 0) {
    return (
      <div className="border border-ink/10 p-8 text-center text-sm text-ink/50">
        This session is fully booked. Check the calendar for other dates.
      </div>
    );
  }

  if (status === 'done') {
    return (
      <div className="border border-moss/30 bg-moss/5 p-8 text-center">
        <p className="font-display text-xl mb-2">You&rsquo;re in.</p>
        <p className="text-sm text-ink/60">
          A confirmation is on its way to {form.email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-ink/10 p-8 flex flex-col gap-5">
      <div>
        <label className="block text-xs uppercase tracking-widest2 text-ink/50 mb-2" htmlFor="name">Name</label>
        <input
          id="name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border-b border-ink/20 bg-transparent px-0 py-2 focus:outline-none focus:border-ink"
        />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-widest2 text-ink/50 mb-2" htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border-b border-ink/20 bg-transparent px-0 py-2 focus:outline-none focus:border-ink"
        />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-widest2 text-ink/50 mb-2" htmlFor="phone">Phone (optional)</label>
        <input
          id="phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full border-b border-ink/20 bg-transparent px-0 py-2 focus:outline-none focus:border-ink"
        />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-widest2 text-ink/50 mb-2" htmlFor="notes">Anything I should know? (optional)</label>
        <textarea
          id="notes"
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full border-b border-ink/20 bg-transparent px-0 py-2 focus:outline-none focus:border-ink resize-none"
        />
      </div>
      {error && <p className="text-sm text-rust">{error}</p>}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-2 bg-ink text-paper px-6 py-3 text-xs uppercase tracking-widest2 hover:bg-moss transition-colors disabled:opacity-50"
      >
        {status === 'submitting' ? 'Booking…' : `Book my spot (${spotsLeft} left)`}
      </button>
    </form>
  );
}
