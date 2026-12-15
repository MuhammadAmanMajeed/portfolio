import { Rocket, Sparkles, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const ICON_MAP = {
  Rocket,
  Wrench,
  Sparkles,
};

export default function Skills() {
  const { skillTiers } = PORTFOLIO_DATA;

  return (
    <section
      id="skills"
      className="border-y py-16 sm:py-20"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>
            Tech Stack
          </h2>
          <p className="mt-2 text-base" style={{ color: 'var(--text-muted)' }}>
            Focused, project-backed tools organized by real hands-on depth
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {skillTiers.map((group) => {
            const IconComponent = ICON_MAP[group.icon] || Wrench;
            return (
              <div key={group.tier} className="theme-card rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold" style={{ color: 'var(--text)' }}>
                      {group.tier}
                    </h3>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="theme-pill rounded-lg px-2.5 py-1 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
