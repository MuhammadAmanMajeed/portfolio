import { Printer } from 'lucide-react';
import Modal from './Modal';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const { profile, projects, skillGroups, experience, education, certifications } = PORTFOLIO_DATA;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Curriculum Vitae"
      subtitle={profile.name}
      maxWidth="max-w-3xl"
    >
      <div className="mb-4 flex items-center justify-end">
        <button
          type="button"
          onClick={() => window.print()}
          className="theme-accent-btn inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      <div
        id="printable-resume"
        className="space-y-5 rounded-xl border p-6 text-sm leading-relaxed"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--border)',
          color: 'var(--text)',
        }}
      >
        <div className="border-b pb-4" style={{ borderColor: 'var(--border)' }}>
          <h2 className="text-2xl font-bold">{profile.name}</h2>
          <p className="font-medium" style={{ color: 'var(--accent)' }}>
            {profile.role}
          </p>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            {profile.phone} • {profile.email} • linkedin.com/in/iamanmajeed • {profile.location}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Professional Summary
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
            {profile.bio}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Projects
          </h3>
          <div className="mt-2 space-y-3">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">{project.title}</span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {project.period}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Work Experience
          </h3>
          <div className="mt-2 space-y-3">
            {experience.map((job, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">
                    {job.role}, {job.company}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {job.period}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {job.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Core Skills
          </h3>
          <div className="mt-1.5 space-y-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            {skillGroups.map((group) => (
              <p key={group.title}>
                <strong style={{ color: 'var(--text)' }}>{group.title}:</strong> {group.skills.join(', ')}
              </p>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Education
            </h3>
            <div className="mt-1.5 space-y-2 text-xs">
              {education.map((edu, idx) => (
                <div key={idx}>
                  <p className="font-semibold">{edu.institution}</p>
                  <p style={{ color: 'var(--text-muted)' }}>
                    {edu.degree} ({edu.period})
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Certifications
            </h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs" style={{ color: 'var(--text-muted)' }}>
              {certifications.map((cert, idx) => (
                <li key={idx}>
                  <strong style={{ color: 'var(--text)' }}>{cert.title}:</strong> {cert.issuer}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}

