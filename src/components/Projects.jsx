import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Code2, ExternalLink, FolderGit2, GitBranch } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import Modal from './Modal';

export default function Projects() {
  const { projects, projectCategories } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>
              Featured Projects
            </h2>
            <p className="mt-2 text-base" style={{ color: 'var(--text-muted)' }}>
              Measurable results, architecture pipelines, and trade-offs behind each build
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm"
                  style={{
                    backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg-elevated)',
                    borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                    color: isSelected ? 'var(--accent-contrast)' : 'var(--text-muted)',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const visibleTech = project.tech.slice(0, 4);
            const remainingCount = project.tech.length - visibleTech.length;

            return (
              <article
                key={project.id}
                className="theme-card flex flex-col justify-between rounded-2xl p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {project.demoUrl && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: 'var(--badge-live)' }}
                        />
                      )}
                      {project.status}
                    </span>
                    <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      {project.period}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="mt-4 block text-left"
                  >
                    <h3
                      className="text-xl font-bold leading-snug transition-colors hover:underline"
                      style={{ color: 'var(--text)' }}
                    >
                      {project.title}
                    </h3>
                  </button>

                  <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {project.summary}
                  </p>

                  {project.metrics && (
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-lg border px-2.5 py-2"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            borderColor: 'var(--border)',
                          }}
                        >
                          <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                            {metric.label}
                          </p>
                          <p className="font-mono text-xs font-bold" style={{ color: 'var(--text)' }}>
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {visibleTech.map((tech) => (
                      <span
                        key={tech}
                        className="theme-pill rounded-md px-2 py-0.5 font-mono text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {remainingCount > 0 && (
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        +{remainingCount}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className="mt-6 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex items-center gap-4 text-sm font-medium">
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
                      style={{ color: 'var(--text)' }}
                    >
                      <Code2 className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                      <span>Code</span>
                    </a>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
                        style={{ color: 'var(--text)' }}
                      >
                        <ExternalLink className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-80"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span>Architecture &amp; Proof</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title || ''}
        subtitle={activeProject ? `${activeProject.category} • ${activeProject.period}` : ''}
      >
        {activeProject && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
              {activeProject.summary}
            </p>

            {activeProject.metrics && (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {activeProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border p-3"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-bold sm:text-sm" style={{ color: 'var(--accent)' }}>
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeProject.architecture && (
              <div>
                <h4
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text)' }}
                >
                  <GitBranch className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span>System Architecture</span>
                </h4>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {activeProject.architecture.map((step, idx) => (
                    <div key={step} className="flex items-center gap-2">
                      <span
                        className="rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                        }}
                      >
                        {step}
                      </span>
                      {idx < activeProject.architecture.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text)' }}>
                Key Engineering Highlights
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                {activeProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeProject.tradeoffs && (
              <div
                className="rounded-xl border p-4 text-sm"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  Trade-Offs &amp; Design Notes
                </p>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {activeProject.tradeoffs}
                </p>
              </div>
            )}

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text)' }}>
                Technologies Used
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeProject.tech.map((item) => (
                  <span key={item} className="theme-pill rounded-lg px-2.5 py-1 font-mono text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              <a
                href={activeProject.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-accent-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>
              {activeProject.demoUrl && (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
