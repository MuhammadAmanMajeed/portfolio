import { Award, Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Experience() {
  const { experience, education, certifications } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <Briefcase className="h-5 w-5" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text)' }}>
                Experience
              </h2>
            </div>

            <div className="mt-8 space-y-6 border-l-2 pl-6" style={{ borderColor: 'var(--border)' }}>
              {experience.map((job, idx) => (
                <div key={idx} className="theme-card relative rounded-2xl p-6 shadow-sm">
                  <span
                    className="absolute -left-[33px] top-7 h-3.5 w-3.5 rounded-full border-2"
                    style={{
                      backgroundColor: 'var(--accent)',
                      borderColor: 'var(--bg)',
                    }}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold" style={{ color: 'var(--text)' }}>
                      {job.role}
                    </h3>
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {job.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                    {job.company} · <span style={{ color: 'var(--text-muted)' }}>{job.location}</span>
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {job.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text)' }}>
                  Education
                </h2>
              </div>

              <div className="mt-8 space-y-5 border-l-2 pl-6" style={{ borderColor: 'var(--border)' }}>
                {education.map((edu, idx) => (
                  <div key={idx} className="theme-card relative rounded-2xl p-6 shadow-sm">
                    <span
                      className="absolute -left-[33px] top-7 h-3.5 w-3.5 rounded-full border-2"
                      style={{
                        backgroundColor: 'var(--accent)',
                        borderColor: 'var(--bg)',
                      }}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold" style={{ color: 'var(--text)' }}>
                        {edu.degree}
                      </h3>
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                      {edu.detail}
                    </p>
                    {edu.link && (
                      <a
                        href={edu.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        <span>{edu.linkLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Award className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text)' }}>
                  Certifications
                </h2>
              </div>

              <div className="mt-6 space-y-3">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="theme-card rounded-2xl p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold" style={{ color: 'var(--text)' }}>
                        {cert.title}
                      </h3>
                      {cert.badge && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          {cert.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                      {cert.issuer}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {cert.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
