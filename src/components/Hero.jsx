import { useEffect, useState } from 'react';
import { ArrowRight, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Hero() {
  const { profile } = PORTFOLIO_DATA;
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % profile.rotatingTaglines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [profile.rotatingTaglines.length]);

  return (
    <section id="top" className="relative overflow-hidden py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: 'var(--accent)' }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 px-4 sm:px-6 lg:flex-row lg:justify-between">
        <div className="max-w-2xl text-center lg:text-left">
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--border)',
              color: 'var(--accent)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{profile.role}</span>
          </div>

          <p className="text-base font-medium sm:text-lg" style={{ color: 'var(--text-muted)' }}>
            💻 Hi, I&apos;m
          </p>

          <h1
            className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--text)' }}
          >
            {profile.name}
          </h1>

          <p
            className="mt-4 min-h-[3.5rem] text-xl font-bold sm:min-h-[2rem] sm:text-2xl"
            style={{ color: 'var(--accent)' }}
          >
            {profile.rotatingTaglines[phraseIndex]}
          </p>

          <p
            className="mt-3 text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-muted)' }}
          >
            {profile.bio}
          </p>

          <div
            className="mt-4 flex items-center justify-center gap-2 text-sm lg:justify-start"
            style={{ color: 'var(--text-muted)' }}
          >
            <MapPin className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>{profile.location}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href="#projects"
              className="theme-accent-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-sm"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors hover:opacity-85"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              Get In Touch
            </a>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="rounded-xl border p-2.5 transition-colors hover:opacity-80"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="rounded-xl border p-2.5 transition-colors hover:opacity-80"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative shrink-0">
          <div
            className="relative h-48 w-48 overflow-hidden rounded-3xl border-2 p-1.5 shadow-xl sm:h-64 sm:w-64"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--accent)',
            }}
          >
            {!imgError ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                onError={() => setImgError(true)}
                className="h-full w-full rounded-2xl object-cover"
              />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center rounded-2xl text-4xl font-extrabold"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                {profile.initials}
              </div>
            )}
          </div>

          <div
            className="mt-3 flex items-center justify-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium shadow-sm"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--badge-live)' }}
            />
            <span>Entry-Level AI &amp; ML Engineer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
