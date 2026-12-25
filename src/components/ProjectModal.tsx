import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, X } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolio';
import { MediaFrame } from './MediaFrame';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectPrevious: () => void;
  onSelectNext: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onSelectPrevious,
  onSelectNext,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onSelectPrevious();
      } else if (event.key === 'ArrowRight') {
        onSelectNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectPrevious, onSelectNext]);

  if (!project) return null;

  const inquiryHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Inquiry about ${project.title}`
  )}`;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4 sm:px-7">
          <div className="flex min-w-0 items-center gap-2 text-xs text-ink-muted">
            <span className="font-mono tabular-nums text-ink">{project.index}.</span>
            <span className="truncate">{project.kicker}</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-ink-secondary transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MediaFrame
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                fallbackTone={project.fallbackTone}
                className="aspect-[4/3] w-full lg:h-full lg:min-h-[360px]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-medium leading-tight tracking-tight text-ink sm:text-[28px]"
                  style={{ textWrap: 'balance' }}
                >
                  {project.title}
                </h2>

                <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>

                <div className="mt-6 border-t border-hairline pt-5">
                  <h3 className="text-xs font-semibold text-ink">Key exploration areas</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                    {project.details.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-ink-muted">
                          —
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.note && (
                  <p className="mt-5 rounded-lg border border-hairline bg-paper px-4 py-3 text-[13px] leading-relaxed text-ink-secondary">
                    {project.note}
                  </p>
                )}

                <div className="mt-6 border-t border-hairline pt-4">
                  <p className="text-xs text-ink-muted">
                    Focus:{' '}
                    <span className="font-medium text-ink">
                      {project.technologies.join(' · ')}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                  >
                    <span>Open repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={inquiryHref}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {project.hasRepository ? 'Request repository link' : 'Ask about this project'}
                    </span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-md border border-hairline bg-surface px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-hairline bg-paper px-5 py-3 sm:px-7">
          <button
            type="button"
            onClick={onSelectPrevious}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={onSelectNext}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
          >
            <span>Next project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
