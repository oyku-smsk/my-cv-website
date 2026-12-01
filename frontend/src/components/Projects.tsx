import { ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../types/cv';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  items: ProjectItem[];
  onAskAboutProject: (projectTitle: string) => void;
}

/** Creative editorial project cards with subtle hover elevation and contextual AI prompt triggers. */
export function Projects({ items, onAskAboutProject }: ProjectsProps) {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-hairline bg-cream/40 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="02"
          title="Selected Projects"
          subtitle="Applied strategy, product & engineering"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((project, index) => {
            const cardNumber = String(index + 1).padStart(2, '0');
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-blush-200 hover:shadow-[0_14px_34px_rgba(30,27,24,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-blush-600 uppercase">
                      <span className="h-px w-4 bg-blush-400" />
                      Project {cardNumber}
                    </span>
                    <span className="text-xs text-ink-muted">{project.period}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-medium tracking-tight text-ink transition-colors duration-200 group-hover:text-blush-600">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  {project.highlights.length > 0 ? (
                    <ul className="mt-4 space-y-1.5 border-l border-blush-200 pl-3.5">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-xs leading-relaxed text-ink/85">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <div className="mt-6 border-t border-hairline/80 pt-5">
                  {project.techStack.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-cream px-2.5 py-0.5 text-xs text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink transition-colors hover:text-blush-600"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => onAskAboutProject(project.title)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blush-200/80 bg-blush-50/70 px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-blush-400 hover:bg-blush-100/70"
                    >
                      <Sparkles className="h-3 w-3 text-blush-600" />
                      <span>Ask AI</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
