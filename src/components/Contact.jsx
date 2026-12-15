import { useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import ResumeModal from './ResumeModal';

export default function Contact() {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Recruiter'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>
            Get In Touch
          </h2>
          <p className="mt-2 text-base" style={{ color: 'var(--text-muted)' }}>
            Reach out via email, LinkedIn, or the quick message form below
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="theme-card flex flex-col justify-between rounded-2xl p-6 shadow-sm sm:p-8">
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--badge-live)' }}
                />
                {profile.availabilityTitle}
              </span>

              <h3 className="mt-4 text-xl font-bold" style={{ color: 'var(--text)' }}>
                {profile.availabilityText}
              </h3>

              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Let&apos;s connect to discuss AI automation workflows, local RAG systems, or machine learning projects. Phone contact is included inside my downloadable ATS resume.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <span className="flex items-center gap-3 overflow-hidden">
                    <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span className="truncate font-mono text-sm">{profile.email}</span>
                  </span>
                  <span
                    className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Click to copy</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>

            <div
              className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
              style={{ borderColor: 'var(--border)' }}
            >
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="theme-accent-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                <FileText className="h-4 w-4" />
                <span>View / Download Resume</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Find me on
                </span>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border p-2 transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border p-2 transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="theme-card flex flex-col justify-between rounded-2xl p-6 shadow-sm sm:p-8"
          >
            <div>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text)' }}>
                Send a Message
              </h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                Opens your email client pre-filled — no third-party tracking.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Role details, project idea, or interview availability..."
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="submit"
                className="theme-accent-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                  Opening email draft...
                </span>
              )}
            </div>
          </form>
        </div>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
