import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { ContactInfo } from '../types/cv';
import { SectionHeader } from './SectionHeader';

interface ContactProps {
  contact: ContactInfo;
  onOpenChat: () => void;
}

/** Editorial contact section with one-click email copy and clean external links. */
export function Contact({ contact, onOpenChat }: ContactProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const externalLinks = [
    contact.linkedin ? { label: 'LinkedIn', href: contact.linkedin } : null,
    contact.github ? { label: 'GitHub', href: contact.github } : null,
    contact.website ? { label: 'Website', href: contact.website } : null,
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  return (
    <section id="contact" className="scroll-mt-24 border-t border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          index="05"
          title="Contact"
          subtitle="Let's connect"
        />

        <div className="grid gap-8 rounded-2xl border border-hairline bg-surface p-7 sm:p-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="font-serif text-2xl leading-snug font-medium text-ink sm:text-3xl">
              Interested in collaborating or learning more about my work?
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
              Feel free to reach out directly via email, connect through the links provided, or ask
              my AI assistant a quick question about my background.
            </p>

            <div className="no-print mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-[#322C28]"
              >
                <Mail className="h-4 w-4 text-blush-200" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-blush-200 hover:bg-blush-50/60"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-blush-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-ink-muted" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-sm font-medium text-blush-600 transition-colors hover:text-ink"
              >
                <span>Open AI Assistant</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4 border-t border-hairline pt-6 text-sm md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blush-600" />
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                  Email
                </p>
                <p className="mt-0.5 font-medium break-all text-ink">{contact.email}</p>
              </div>
            </div>

            {contact.phone ? (
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blush-600" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                    Phone
                  </p>
                  <p className="mt-0.5 font-medium text-ink">{contact.phone}</p>
                </div>
              </div>
            ) : null}

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blush-600" />
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                  Location
                </p>
                <p className="mt-0.5 font-medium text-ink">{contact.location}</p>
              </div>
            </div>

            {externalLinks.length > 0 ? (
              <div className="flex items-start gap-3 pt-1">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-blush-600" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                    Profiles
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-3">
                    {externalLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-blush-600"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
