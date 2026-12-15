import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import Modal from './Modal';

export default function Blog() {
  const { posts, profile } = PORTFOLIO_DATA;
  const [activePost, setActivePost] = useState(null);

  return (
    <section
      id="blog"
      className="border-y py-16 sm:py-20"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>
              Recent Posts
            </h2>
            <p className="mt-2 text-base" style={{ color: 'var(--text-muted)' }}>
              Notes and case studies from building AI automation and ML projects
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="theme-card flex flex-col justify-between rounded-2xl p-6 shadow-sm">
              <div>
                <span
                  className="inline-block rounded-full px-2.5 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  {post.tag}
                </span>

                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="mt-4 block text-left"
                >
                  <h3
                    className="text-lg font-bold leading-snug hover:underline"
                    style={{ color: 'var(--text)' }}
                  >
                    {post.title}
                  </h3>
                </button>

                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
                  <span>
                    {profile.shortName} • {post.date}
                  </span>
                  <span>{post.readTime}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>Read more</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(activePost)}
        onClose={() => setActivePost(null)}
        title={activePost?.title || ''}
        subtitle={activePost ? `${activePost.tag} • ${activePost.readTime}` : ''}
      >
        {activePost && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <BookOpen className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              <span>
                By {profile.name} • {activePost.date}
              </span>
            </div>

            {activePost.content.map((paragraph, idx) => (
              <p key={idx} className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </Modal>
    </section>
  );
}

