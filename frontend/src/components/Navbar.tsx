import { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  fullName: string;
  onOpenChat: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

/** Sticky editorial navigation header with smooth section links and AI assistant trigger. */
export function Navbar({ fullName, onOpenChat }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-hairline/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#about"
          className="font-serif text-lg font-medium tracking-tight text-ink transition-colors hover:text-blush-600"
        >
          {fullName}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-xs font-medium tracking-[0.12em] text-ink-muted uppercase transition-colors hover:text-ink"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-blush-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenChat}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blush-200 bg-blush-50 px-3.5 py-1.5 text-xs font-medium text-ink transition-all duration-200 hover:border-blush-400 hover:bg-blush-100/70"
          >
            <Sparkles className="h-3.5 w-3.5 text-blush-600" />
            <span>Ask AI</span>
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenChat}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blush-200 bg-blush-50 px-3 py-1.5 text-xs font-medium text-ink"
          >
            <Sparkles className="h-3.5 w-3.5 text-blush-600" />
            <span>Ask AI</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-hairline p-2 text-ink transition-colors hover:bg-cream"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          className="border-t border-hairline bg-canvas px-6 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-sm font-medium text-ink-muted transition-colors hover:text-blush-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
