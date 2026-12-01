import type { SkillCategory } from '../types/cv';
import { SectionHeader } from './SectionHeader';

interface SkillsProps {
  categories: SkillCategory[];
}

/** Categorized skills and capabilities grid with warm cream cards and blush hover accents. */
export function Skills({ categories }: SkillsProps) {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="03"
          title="Skills & Capabilities"
          subtitle="Tools, strategy & technical foundations"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {categories.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-hairline bg-surface p-6 transition-colors duration-200 hover:border-blush-200"
            >
              <h3 className="flex items-center gap-2 font-serif text-lg font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-blush-400" />
                <span>{group.category}</span>
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-hairline bg-canvas px-3 py-1 text-xs font-medium text-ink/90 transition-colors hover:border-blush-200 hover:bg-blush-50/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
