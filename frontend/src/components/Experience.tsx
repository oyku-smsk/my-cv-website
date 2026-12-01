import type { ExperienceItem } from '../types/cv';
import { SectionHeader } from './SectionHeader';

interface ExperienceProps {
  items: ExperienceItem[];
}

/** Editorial two-column experience timeline highlighting roles, impact, and tools. */
export function Experience({ items }: ExperienceProps) {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="01"
          title="Experience"
          subtitle="Roles, leadership & impact"
        />

        <div className="divide-y divide-hairline">
          {items.map((item) => (
            <article
              key={item.id}
              className="group grid gap-5 py-8 first:pt-2 last:pb-2 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="text-xs font-medium tracking-[0.12em] text-blush-600 uppercase">
                  {item.period}
                </p>
                <p className="mt-1.5 font-serif text-lg font-medium text-ink">
                  {item.company}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">{item.location}</p>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-serif text-xl font-medium text-ink transition-colors duration-200 group-hover:text-blush-600">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.summary}
                </p>

                {item.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.technologies.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-xs text-ink-muted transition-colors group-hover:border-blush-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
