interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

/** Shared editorial section header with numeral index, serif title, and hairline rule. */
export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 border-b border-hairline pb-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex items-baseline gap-3">
          <span className="font-sans text-xs font-medium tracking-[0.18em] text-blush-600 uppercase">
            {index}
          </span>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
        </div>
        {subtitle ? (
          <p className="text-sm text-ink-muted">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}
