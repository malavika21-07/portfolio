import { useCallback, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { Header } from './components/Header';
import { MediaFrame } from './components/MediaFrame';
import { ProjectModal } from './components/ProjectModal';
import {
  JOURNEY_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TOOLKIT_NOTE,
  type ProjectCategory,
} from './data/portfolio';

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'concepts', label: 'Concepts' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const selectedProject = useMemo(
    () => PROJECTS.find((item) => item.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handleSelectPrevious = useCallback(() => {
    if (!selectedProjectId) return;
    const currentIndex = PROJECTS.findIndex((item) => item.id === selectedProjectId);
    const prevIndex = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProjectId(PROJECTS[prevIndex].id);
  }, [selectedProjectId]);

  const handleSelectNext = useCallback(() => {
    if (!selectedProjectId) return;
    const currentIndex = PROJECTS.findIndex((item) => item.id === selectedProjectId);
    const nextIndex = (currentIndex + 1) % PROJECTS.length;
    setSelectedProjectId(PROJECTS[nextIndex].id);
  }, [selectedProjectId]);

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header />

      <main>
        {/* Hero Split */}
        <section
          aria-labelledby="hero-heading"
          className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:px-10 lg:pb-20 lg:pt-16"
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-[13px] font-medium text-ink-muted">
                  {PROFILE.shortRole}
                </p>

                <h1
                  id="hero-heading"
                  className="font-display mt-5 text-[clamp(2.45rem,4.8vw,3.9rem)] font-medium leading-[1.06] tracking-tight text-ink"
                  style={{ textWrap: 'balance' }}
                >
                  {PROFILE.heroHeadlinePrefix}{' '}
                  <span className="italic font-normal text-cobalt">
                    {PROFILE.heroHeadlineItalic}
                  </span>{' '}
                  {PROFILE.heroHeadlineSuffix}
                </h1>

                <p className="mt-6 max-w-[58ch] text-base leading-[1.7] text-ink-secondary sm:text-[17px]">
                  {PROFILE.heroIntro}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                  >
                    <span>Explore projects</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group inline-flex min-h-[44px] shrink-0 items-center gap-1 whitespace-nowrap border-b border-hairline-strong pb-0.5 text-sm font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                  >
                    <span>{PROFILE.email}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <div className="mt-10 hidden border-t border-hairline pt-6 lg:block">
                <p className="text-xs text-ink-muted">
                  Currently studying software foundations, data structures, and applied
                  computer vision.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                fallbackTitle={PROFILE.name}
                fallbackTone="from-slate-200 to-slate-300"
                priority
                className="mx-auto aspect-[3/4] w-full max-w-sm rounded-2xl border border-hairline sm:max-w-md lg:mx-0 lg:h-full lg:max-w-none"
                imgClassName="object-[50%_24%]"
              />
            </div>
          </div>

          {/* Full-width key facts row below the hero split */}
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-hairline pt-8 sm:mt-16 lg:grid-cols-4">
            {PROFILE.quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs text-ink-muted">{fact.label}</dt>
                <dd className="mt-1.5 text-[15px] font-medium tabular-nums text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 01. About */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-hairline bg-surface"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums text-ink-muted">
                  01. About
                </p>
                <h2
                  id="about-heading"
                  className="font-display mt-3 text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-tight tracking-tight text-ink"
                  style={{ textWrap: 'balance' }}
                >
                  A little about me
                </h2>
              </div>

              <div className="lg:col-span-8">
                <p className="max-w-[65ch] text-[17px] leading-[1.75] text-ink-secondary sm:text-[18px]">
                  {PROFILE.aboutLead}
                </p>

                <div className="mt-12 grid grid-cols-1 gap-8 border-t border-hairline pt-8 sm:grid-cols-3">
                  {PROFILE.aboutHighlights.map((item) => (
                    <div key={item.label}>
                      <h3 className="text-xs font-semibold text-ink">{item.label}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Projects & explorations */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="border-t border-hairline bg-paper"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs tabular-nums text-ink-muted">
                  02. Selected Work
                </p>
                <h2
                  id="projects-heading"
                  className="font-display mt-3 text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-tight tracking-tight text-ink"
                  style={{ textWrap: 'balance' }}
                >
                  Projects &amp; explorations
                </h2>
              </div>

              {/* Interactive segmented filter control */}
              <div
                role="tablist"
                aria-label="Filter projects"
                className="inline-flex w-fit items-center gap-1 rounded-lg border border-hairline bg-surface p-1"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt ${
                        isActive
                          ? 'bg-ink text-white'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-10">
              {visibleProjects.map((project) => (
                <article key={project.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                  >
                    <div className="overflow-hidden rounded-xl border border-hairline bg-surface">
                      <MediaFrame
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        fallbackTone={project.fallbackTone}
                        className="aspect-[4/3] w-full"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="mt-5 flex flex-1 flex-col">
                    <p className="text-xs font-medium text-ink-muted">
                      {project.kicker}
                    </p>

                    <h3 className="font-display mt-2 text-2xl font-medium leading-snug tracking-tight text-ink">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="text-left transition-colors duration-150 hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-secondary">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
                      <p className="text-xs text-ink-muted">
                        {project.technologies.join(' · ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap text-[13px] font-medium text-ink transition-colors hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                      >
                        <span>{project.actionLabel}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Toolkit */}
        <section
          id="toolkit"
          aria-labelledby="toolkit-heading"
          className="border-t border-hairline bg-surface"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums text-ink-muted">
                  03. Toolkit
                </p>
                <h2
                  id="toolkit-heading"
                  className="font-display mt-3 text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-tight tracking-tight text-ink"
                  style={{ textWrap: 'balance' }}
                >
                  Skills I&apos;m developing
                </h2>
                <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-ink-secondary">
                  {TOOLKIT_NOTE}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-8">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title} className="border-t border-ink/15 pt-5">
                    <h3 className="text-xs font-semibold text-ink-muted">
                      {group.title}
                    </h3>
                    <ul className="mt-4 divide-y divide-hairline">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="py-3 text-[15px] font-medium text-ink"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04. Journey */}
        <section
          id="journey"
          aria-labelledby="journey-heading"
          className="border-t border-hairline bg-paper"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums text-ink-muted">
                  04. Journey
                </p>
                <h2
                  id="journey-heading"
                  className="font-display mt-3 text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-tight tracking-tight text-ink"
                  style={{ textWrap: 'balance' }}
                >
                  Learning beyond the classroom
                </h2>
              </div>

              <ol className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
                {JOURNEY_ITEMS.map((entry) => (
                  <li
                    key={entry.title}
                    className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <p className="font-mono text-xs font-medium tabular-nums text-ink-muted sm:col-span-3">
                      {entry.period}
                    </p>
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-xl font-medium tracking-tight text-ink">
                        {entry.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-ink-secondary">
                        {entry.subtitle}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 05. Contact & Footer */}
        <ContactSection />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        onSelectPrevious={handleSelectPrevious}
        onSelectNext={handleSelectNext}
      />
    </div>
  );
}
