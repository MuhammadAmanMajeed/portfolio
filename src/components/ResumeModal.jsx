import { Printer } from 'lucide-react';
import Modal from './Modal';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const { profile, projects, skillTiers, experience, education, certifications } = PORTFOLIO_DATA;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="ATS-Friendly Resume"
      subtitle={profile.name}
      maxWidth="max-w-3xl"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Clean single-column format ready to print or save as a 1-page PDF.
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="theme-accent-btn inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <div
        id="printable-resume"
        className="space-y-4 rounded-xl border p-6 text-xs leading-relaxed"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--border)',
          color: 'var(--text)',
        }}
      >
        <div className="border-b pb-3" style={{ borderColor: 'var(--border)' }}>
          <h2 className="text-xl font-bold">{profile.name}</h2>
          <p className="font-semibold" style={{ color: 'var(--accent)' }}>
            {profile.role}
          </p>
          <p className="mt-1" style={{ color: 'var(--text-muted)' }}>
            {profile.resumePhone} • {profile.email} • linkedin.com/in/iamanmajeed • github.com/MuhammadAmanMajeed •{' '}
            {profile.location}
          </p>
        </div>

        <div>
          <h3 className="font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Summary
          </h3>
          <p className="mt-1" style={{ color: 'var(--text-muted)' }}>
            {profile.bio}
          </p>
        </div>

        <div>
          <h3 className="font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Projects
          </h3>
          <div className="mt-1.5 space-y-2.5">
            {projects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">{project.title}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{project.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4" style={{ color: 'var(--text-muted)' }}>
                  {project.highlights.slice(0, 2).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Experience
          </h3>
          <div className="mt-1.5 space-y-2.5">
            {experience.map((job, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">
                    {job.role}, {job.company}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>{job.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4" style={{ color: 'var(--text-muted)' }}>
                  {job.bullets.slice(0, 3).map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Technical Skills
          </h3>
          <div className="mt-1 space-y-0.5" style={{ color: 'var(--text-muted)' }}>
            {skillTiers.map((group) => (
              <p key={group.tier}>
                <strong style={{ color: 'var(--text)' }}>{group.tier}:</strong> {group.skills.join(', ')}
              </p>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Education
            </h3>
            <div className="mt-1 space-y-1.5">
              {education.map((edu, idx) => (
                <div key={idx}>
                  <p className="font-semibold">{edu.degree}</p>
                  <p style={{ color: 'var(--text-muted)' }}>
                    {edu.institution} ({edu.period})
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Certifications
            </h3>
            <ul className="mt-1 list-disc space-y-1 pl-4" style={{ color: 'var(--text-muted)' }}>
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
