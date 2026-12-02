import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import content from '../data/portfolioContent.json';
import { siteConfig } from '../data/siteConfig';
import { MagneticButton, SectionHeader, SectionReveal } from '../animations/Reveal';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { contact } = content;
  const { social } = siteConfig;

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'info' | 'error', text: string, mailtoUrl?: string }

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name (at least 2 characters).';
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (form.subject.trim().length < 2) nextErrors.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) nextErrors.message = 'Message must be at least 10 characters.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${social.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch(`${siteConfig.api.baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus({ type: 'success', text: data.message || 'Message sent successfully!' });
        setForm({ name: '', email: '', subject: '', message: '' });
        return;
      }

      if (data.errors) {
        setErrors(data.errors);
        setStatus({ type: 'error', text: data.message || 'Please check the highlighted fields.' });
        return;
      }

      // Mailto fallback when backend SMTP is not configured
      const mailtoUrl = buildMailtoUrl();
      setStatus({
        type: 'info',
        text:
          data.message ||
          'Backend email service is not configured. Click below to open your email client directly.',
        mailtoUrl,
      });
    } catch {
      const mailtoUrl = buildMailtoUrl();
      setStatus({
        type: 'info',
        text: 'Flask API is offline in this session. Use the direct email link below to send your message.',
        mailtoUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CONTACT"
          title={contact.heading}
          subtitle={contact.support}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <SectionReveal className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-3xl p-7 sm:p-8 glass-panel">
            <div className="space-y-5">
              <span className="font-mono-code text-xs tracking-[0.2em] text-[#00D9FF]">
                DIRECT CHANNELS
              </span>

              <a
                href={`mailto:${social.email}`}
                className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.02] p-4 transition-colors hover:border-[#00D9FF]/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#655BFF]/15 text-[#A78BFA]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-code text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                    {social.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${social.phone}`}
                className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.02] p-4 transition-colors hover:border-[#00D9FF]/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00D9FF]/15 text-[#00D9FF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{social.phone}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.02] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A78BFA]/15 text-[#A78BFA]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{social.location}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-6">
              <a
                href={social.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/[0.02] py-3 font-mono-code text-xs text-[var(--text-primary)] transition-colors hover:border-[#00D9FF]"
              >
                <Linkedin className="h-4 w-4 text-[#00D9FF]" />
                <span>{social.linkedinHandle}</span>
              </a>
              <a
                href={social.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/[0.02] py-3 font-mono-code text-xs text-[var(--text-primary)] transition-colors hover:border-[#655BFF]"
              >
                <Github className="h-4 w-4 text-[#A78BFA]" />
                <span>{social.githubHandle}</span>
              </a>
            </div>
          </SectionReveal>

          {/* Contact Form */}
          <SectionReveal delay={0.08} className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono-code text-xs text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Prahaspathi V S"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#00D9FF] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono-code text-xs text-[var(--text-secondary)]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#00D9FF] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono-code text-xs text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project collaboration, internship, or AI idea"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#00D9FF] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono-code text-xs text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about what you're building or looking to collaborate on..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#00D9FF] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  className={`flex flex-col gap-3 rounded-2xl border p-4 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : status.type === 'error'
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      : 'border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[var(--text-primary)]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    )}
                    <span>{status.text}</span>
                  </div>
                  {status.mailtoUrl && (
                    <a
                      href={status.mailtoUrl}
                      className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#00D9FF] px-4 py-2 font-mono-code text-xs font-semibold text-[#080B14]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>OPEN IN EMAIL CLIENT</span>
                    </a>
                  )}
                </div>
              )}

              <MagneticButton
                type="submit"
                disabled={submitting}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#655BFF] to-[#00D9FF] px-7 py-3.5 font-mono-code text-xs font-semibold tracking-[0.16em] text-white shadow-[0_12px_32px_-10px_rgba(101,91,255,0.65)] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>SENDING...</span>
                  </>
                ) : (
                  <>
                    <span>LET&apos;S CONNECT →</span>
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </MagneticButton>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
