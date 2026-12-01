interface FooterProps {
  fullName: string;
}

/** Minimalist editorial footer. */
export function Footer({ fullName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-hairline bg-cream/40 pt-8 pb-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 text-xs text-ink-muted sm:flex-row">
        <p>
          <span className="font-serif text-sm text-ink">{fullName}</span> · Portfolio &amp;
          Curriculum Vitae
        </p>
        <p>&copy; {year} · Built with React, TypeScript &amp; Gemini AI</p>
      </div>
    </footer>
  );
}
