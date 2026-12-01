import { ArrowUpRight, Download, MapPin, Printer, Sparkles } from 'lucide-react';
import type { AboutInfo, SkillCategory } from '../types/cv';

interface HeroAboutProps {
  about: AboutInfo;
  skills: SkillCategory[];
  onOpenChat: (prompt?: string) => void;
}

/** Editorial hero and introduction section with restrained blush accents and profile snapshot. */
export function HeroAbout({ about, skills, onOpenChat }: HeroAboutProps) {
  const focusAreas = skills.map((group) => group.category);

  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-hairline bg-gradient-to-b from-canvas via-canvas to-cream/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="animate-fade-up mb-6 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs text-ink-muted shadow-[0_1px_2px_rgba(30,27,24,0.03)]">
              <span className="h-1.5 w-1.5 rounded-full bg-blush-400" />
              <span>{about.availability}</span>
            </div>

            <h1 className="animate-fade-up animate-delay-1 font-serif text-4xl leading-[1.1] font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {about.fullName}
            </h1>

            <p className="animate-fade-up animate-delay-1 mt-4 font-serif text-xl text-blush-600 italic sm:text-2xl">
              {about.headline}
            </p>

            <p className="animate-fade-up animate-delay-2 mt-6 max-w-2xl text-base leading-relaxed font-medium text-ink sm:text-lg">
              {about.tagline}
            </p>

            <div className="animate-fade-up animate-delay-2 mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-ink-muted">
              {about.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="no-print animate-fade-up animate-delay-3 mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenChat()}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-all duration-200 hover:bg-[#322C28]"
              >
                <Sparkles className="h-4 w-4 text-blush-200 transition-transform duration-200 group-hover:scale-110" />
                <span>Ask AI About My Work</span>
              </button>

              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-all duration-200 hover:border-blush-200 hover:bg-blush-50/60"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4 text-blush-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {about.resumeUrl ? (
                <a
                  href={about.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / PDF</span>
                </button>
              )}
            </div>
          </div>

          <aside className="animate-fade-up animate-delay-2 lg:col-span-4">
            <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-[0_8px_30px_rgba(30,27,24,0.03)]">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="text-[11px] font-medium tracking-[0.18em] text-blush-600 uppercase">
                  Editorial Dossier
                </span>
                <span className="h-2 w-2 rounded-full bg-blush-200" />
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                    Based In
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-medium text-ink">
                    <MapPin className="h-3.5 w-3.5 text-blush-600" />
                    <span>{about.location}</span>
                  </dd>
                </div>

                <div className="border-t border-hairline/70 pt-4">
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                    Core Focus Areas
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-hairline bg-cream/70 px-2.5 py-1 text-xs text-ink"
                      >
                        {area}
                      </span>
                    ))}
                  </dd>
                </div>

                <div className="no-print border-t border-hairline/70 pt-4">
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                    Interactive CV
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    Short on time? Ask the AI assistant for a tailored summary of my background and
                    projects.
                  </dd>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenChat('Give me a concise executive summary of this CV.')
                    }
                    className="mt-3 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-blush-600 transition-colors hover:text-ink"
                  >
                    <span>Generate executive summary</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
