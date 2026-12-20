import { useMemo, useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import SpotlightCard from '@/components/SpotlightCard';
import Magnet from '@/components/Magnet';
import { Reveal, SectionHeader } from '@/components/Reveal';
import { SITE } from '@/data/profile';

const INQUIRY_TYPES = [
  'Job Opportunity',
  'Freelance Project',
  '3D/WebGL Build',
  'Bug Fix / Code Rescue',
  'General',
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

export function ContactPage() {
  const [inquiryType, setInquiryType] = useState<InquiryType>('Freelance Project');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const mailtoHref = useMemo(() => {
    const cleanName = name.trim() || 'Someone';
    const subject = `[${inquiryType}] Inquiry from ${cleanName}`;
    const bodyLines = [
      `Hi Nithishkumar,`,
      ``,
      `Inquiry Type: ${inquiryType}`,
      `From: ${name.trim() || '(Your Name)'}`,
      ``,
      message.trim() || 'Sharing a brief note about the role / project scope and timeline:',
      ``,
      `—`,
      `Sent via nithishlabs.github.io`,
    ];
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join('\n'),
    )}`;
  }, [inquiryType, name, message]);

  const quickMailLinks = [
    {
      label: 'Job Opportunity',
      href: `mailto:${SITE.email}?subject=${encodeURIComponent('[Job Opportunity] Senior Frontend Role')}&body=${encodeURIComponent('Hi Nithishkumar,\n\nWe have a frontend role that aligns with your React/TypeScript background.\n\nRole & team:\nLocation / Remote:\n')}`,
    },
    {
      label: 'Freelance Scope',
      href: `mailto:${SITE.email}?subject=${encodeURIComponent('[Freelance Project] Scope & Availability')}&body=${encodeURIComponent('Hi Nithishkumar,\n\nChecking your availability for a scoped React/TypeScript engagement.\n\nSummary:\nTimeline:\n')}`,
    },
    {
      label: 'Bug Fix / Rescue',
      href: `mailto:${SITE.email}?subject=${encodeURIComponent('[Bug Fix / Code Rescue] Quick Help')}&body=${encodeURIComponent('Hi Nithishkumar,\n\nWe need help resolving a frontend issue.\n\nStack:\nCurrent blocker:\n')}`,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 pt-32 pb-24">
      <SectionHeader
        eyebrow="Direct Mail Composer"
        title="Write directly — zero middlemen."
        description="Pick an inquiry type and draft your note below. Clicking Open Mail Client generates a properly URL-encoded mailto: link with zero backend forms or API tracking."
      />

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="hairline-frame rounded-2xl p-6 sm:p-8">
            <div>
              <label className="block font-mono text-[11px] tracking-[0.16em] text-[#8B92A1] uppercase">
                1. Inquiry Type
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((type) => {
                  const active = inquiryType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-white/30 bg-[#E6E8EE] text-[#090A0D]'
                          : 'border-white/[0.1] bg-[#090A0D] text-[#8B92A1] hover:border-white/[0.24] hover:text-[#E6E8EE]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] tracking-[0.16em] text-[#8B92A1] uppercase"
              >
                2. Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Priya Nair"
                className="mt-2.5 w-full rounded-xl border border-white/[0.1] bg-[#090A0D] px-4 py-3 text-sm text-[#E6E8EE] placeholder-[#5F6675] outline-none transition-colors focus:border-white/[0.3]"
              />
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] tracking-[0.16em] text-[#8B92A1] uppercase"
              >
                3. Project or Role Summary
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share stack, scope, timeline, or current blocker..."
                className="mt-2.5 w-full resize-none rounded-xl border border-white/[0.1] bg-[#090A0D] px-4 py-3 text-sm text-[#E6E8EE] placeholder-[#5F6675] outline-none transition-colors focus:border-white/[0.3]"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnet padding={44} magnetStrength={4} maxOffset={6}>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E6E8EE] px-6 py-3 text-sm font-semibold text-[#090A0D] transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" />
                  Open Mail Client
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnet>
              <CopyEmailButton label="Copy email" />
            </div>

            <p className="mt-4 text-xs text-[#5F6675]">
              Target address: <span className="font-mono text-[#8B92A1]">{SITE.email}</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
          <SpotlightCard
            className="rounded-2xl border border-white/[0.09] bg-[#101318] p-6"
            spotlightColor="rgba(230,232,238,0.12)"
            intensity={0.14}
          >
            <h2 className="font-display text-lg font-semibold text-[#E6E8EE]">
              Direct Address & Copy
            </h2>
            <p className="mt-2 font-mono text-sm break-all text-[#E6E8EE]">{SITE.email}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#8B92A1]">
              {SITE.availabilityNote} Based in {SITE.location} ({SITE.timezone}).
            </p>
            <div className="mt-4">
              <CopyEmailButton label="Copy address" variant="solid" />
            </div>
          </SpotlightCard>

          <div className="hairline-frame rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-[#E6E8EE]">
              Quick Pre-Filled Mailto Links
            </h2>
            <p className="mt-1.5 text-xs text-[#8B92A1]">
              Fallback shortcuts if you prefer launching directly without drafting here.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              {quickMailLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-xl border border-white/[0.09] bg-[#090A0D] px-4 py-3 text-sm text-[#E6E8EE] transition-colors hover:border-white/[0.24]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#5F6675]" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
