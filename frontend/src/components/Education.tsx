import { GraduationCap } from 'lucide-react';
import type { EducationItem } from '../types/cv';
import { SectionHeader } from './SectionHeader';

interface EducationProps {
  items: EducationItem[];
}

/** Editorial academic background section. */
export function Education({ items }: EducationProps) {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-t border-hairline bg-cream/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="04"
          title="Education"
          subtitle="Academic background & coursework"
        />

        <div className="space-y-5">
          {items.map((edu) => (
            <article
              key={edu.id}
              className="rounded-2xl border border-hairline bg-surface p-6 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-full border border-blush-200 bg-blush-50 p-2 text-blush-600">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-ink-muted">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-medium tracking-[0.12em] text-blush-600 uppercase">
                  {edu.period}
                </span>
              </div>

              {edu.details.length > 0 ? (
                <ul className="mt-4 space-y-1.5 border-t border-hairline/70 pt-4">
                  {edu.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blush-400" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
