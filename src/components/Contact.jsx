import { useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import ResumeModal from './ResumeModal';

export default function Contact() {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>
            Get In Touch
          </h2>
          <p className="mt-2 text-base" style={{ color: 'var(--text-muted)' }}>
            Let&apos;s build something amazing together
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="theme-card flex flex-col justify-between rounded-2xl p-6 shadow-sm sm:p-8">
            <div>
              <h3 className="text-xl font-bold" style={{ color: 'var(--text)' }}>
                Connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                I&apos;m always interested in hearing about AI automation, machine learning, and entry-level engineering opportunities. Feel free to reach out!
              </p>

              <div className="mt-6 space-y-3">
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

                <div
                  className="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <Phone className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="font-mono">{profile.phone}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
              <a
                href={`mailto:${profile.email}`}
                className="theme-accent-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                <Send className="h-4 w-4" />
                <span>Send a message</span>
              </a>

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

              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Let&apos;s connect and discuss how I can contribute to your team with n8n workflow automation, local RAG &amp; LLM systems, Python backends, and machine learning pipelines.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="theme-accent-btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <FileText className="h-4 w-4" />
                <span>View / Download Resume</span>
              </button>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <Linkedin className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}

