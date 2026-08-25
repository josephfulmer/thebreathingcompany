import nodemailer from 'nodemailer';

function getTransport() {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });
}

// Sends mail if SMTP is configured; otherwise logs to console so local dev
// and first-time setup never crash the booking flow.
export async function sendMail({ to, subject, text, html }) {
  const transport = getTransport();
  const from = process.env.FROM_EMAIL || 'no-reply@example.com';

  if (!transport) {
    console.log('[mail:not configured] Would send email:', { to, subject, text });
    return { sent: false, reason: 'SMTP not configured' };
  }

  await transport.sendMail({ from, to, subject, text, html });
  return { sent: true };
}

export function bookingConfirmationEmail({ name, workshop }) {
  const subject = `You're booked: ${workshop.title}`;
  const text = `Hi ${name},

You're confirmed for "${workshop.title}" on ${workshop.date} at ${workshop.time} (${workshop.location}).

Duration: ${workshop.duration_minutes} minutes

If anything changes on your end, just reply to this email.

See you soon,
${process.env.BUSINESS_NAME || 'The team'}`;
  return { subject, text };
}

export function bookingOwnerNotification({ name, email, phone, workshop }) {
  const subject = `New booking: ${workshop.title}`;
  const text = `New booking for "${workshop.title}" (${workshop.date} ${workshop.time}):

Name: ${name}
Email: ${email}
Phone: ${phone || '—'}`;
  return { subject, text };
}
