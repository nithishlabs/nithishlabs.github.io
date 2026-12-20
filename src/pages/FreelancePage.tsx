import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import SpotlightCard from '@/components/SpotlightCard';
import Magnet from '@/components/Magnet';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { Reveal, SectionHeader, ViewportDivider } from '@/components/Reveal';
import { FREELANCE_PROFILES, SITE } from '@/data/profile';

const ENGAGEMENT_MODELS = [
  {
    code: '01 · ARCHITECTURE',
    title: 'React & TypeScript Architecture',
    description:
      'Legacy-to-modern migrations, scalable Redux Toolkit / TanStack Query boundaries, design-system setup, and Vite bundle optimization.',
  },
  {
    code: '02 · RESCUE',
    title: 'UI Rescue & Bug-Fixing',
    description:
      'Diagnosing and fixing rendering bottlenecks, tricky state bugs, layout shift (CLS), broken viewers, and production regressions.',
  },
  {
    code: '03 · INTERACTIVE 3D',
    title: 'Scroll-Driven WebGL Builds',
    description:
      'Three.js / React Three Fiber showcases wired to Lenis scroll progress with DPR caps, reduced-motion fallbacks, and clean mobile degradation.',
  },
];

export function FreelancePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24">
      <SectionHeader
        eyebrow="Freelance & Advisory"
        title="Scoped engineering work without agency overhead."
        description="Available for senior frontend contracts, targeted rescues, and interactive WebGL deliverables."
      />

      {/* Explicit message-first note */}
      <Reveal className="mt-8 flex items-start gap-3 rounded-xl border border-white/[0.14] bg-[#101318] p-5">
        <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#E6E8EE]" />
        <div>
          <p className="font-medium text-[#E6E8EE]">Message first before scheduling a call</p>
          <p className="mt-1 text-sm leading-relaxed text-[#8B92A1]">
            {SITE.availabilityNote} Share a short summary of the stack, current blocker or goal,
            and target timeline — you will get a direct reply confirming fit and availability.
          </p>
        </div>
      </Reveal>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-[#E6E8EE]">Engagement Models</h2>
        <BentoGrid className="mt-6 md:auto-rows-[12.5rem] md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model) => (
            <BentoGridItem
              key={model.code}
              title={model.title}
              description={model.description}
              header={
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#5F6675] uppercase">
                  {model.code}
                </span>
              }
            />
          ))}
        </BentoGrid>
      </section>

      <ViewportDivider className="my-16 px-0" />

      <section>
        <h2 className="font-display text-2xl font-semibold text-[#E6E8EE]">
          Freelance Platforms
        </h2>
        <p className="mt-2 text-sm text-[#8B92A1]">
          Prefer escrow-managed invoicing? Connect on any of the verified platforms below, or reach
          out directly via email.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FREELANCE_PROFILES.map((profile) => (
            <SpotlightCard
              key={profile.label}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101318] p-6"
              spotlightColor="rgba(230,232,238,0.12)"
              intensity={0.14}
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-[#E6E8EE]">
                  {profile.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8B92A1]">{profile.note}</p>
              </div>
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-[#E6E8EE] transition-opacity hover:opacity-80"
              >
                Open {profile.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="mt-16 flex flex-wrap items-center gap-4 rounded-2xl border border-white/[0.09] bg-[#101318] p-8">
        <div className="mr-auto">
          <h2 className="font-display text-2xl font-semibold text-[#E6E8EE]">
            Ready to share your brief?
          </h2>
          <p className="mt-1 text-sm text-[#8B92A1]">
            Generate a pre-filled email in your mail client or copy the address directly.
          </p>
        </div>
        <Magnet padding={40} magnetStrength={4} maxOffset={6}>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#E6E8EE] px-6 py-3 text-sm font-semibold text-[#090A0D] hover:opacity-90"
          >
            Compose Message
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Magnet>
        <CopyEmailButton label="Copy email" />
      </section>
    </div>
  );
}
