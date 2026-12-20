import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Lock, Terminal } from 'lucide-react';
import SpotlightCard from '@/components/SpotlightCard';
import { Reveal, SectionHeader } from '@/components/Reveal';
import { CaseStudyNav } from '@/components/CaseStudyNav';
import { PACKAGES } from '@/data/packages';

export function PackagesHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <SectionHeader
        eyebrow="Atum npm Ecosystem"
        title="Published packages built for production React."
        description="Three packages adopted across 15+ countries. Source repositories are private — every package links strictly to its public npm artifact and live showcase where available."
      />

      <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#101318] px-4 py-2 font-mono text-xs text-[#8B92A1]">
        <Lock className="h-3.5 w-3.5 text-[#5F6675]" />
        Source repositories are private · npm & live showcases only
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PACKAGES.map((pkg, idx) => (
          <Reveal key={pkg.slug} delay={idx * 0.06}>
            <SpotlightCard
              className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101318] p-7"
              spotlightColor="rgba(230,232,238,0.14)"
              intensity={0.14}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#5F6675]">0{idx + 1}</span>
                  <span className="rounded-full border border-white/[0.12] bg-[#090A0D] px-2.5 py-1 font-mono text-[11px] text-[#8B92A1]">
                    v{pkg.version}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-semibold text-[#E6E8EE]">
                  {pkg.name}
                </h2>
                <p className="mt-1 font-mono text-xs text-[#8B92A1]">{pkg.npmName}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#8B92A1]">{pkg.summary}</p>

                {pkg.futureDirection ? (
                  <p className="mt-4 rounded-lg border border-white/[0.07] bg-[#090A0D] px-3 py-2 text-xs text-[#9BA3B4]">
                    Direction: <strong className="text-[#E6E8EE]">{pkg.futureDirection.name}</strong> (Supabase + GitHub Actions)
                  </p>
                ) : null}
              </div>

              <div className="mt-6">
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#090A0D] px-3 py-2 font-mono text-[11px] text-[#E6E8EE]">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-[#5F6675]" />
                  <span className="truncate">{pkg.installCmd}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    to={pkg.route}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E6E8EE] px-4 py-2 text-xs font-semibold text-[#090A0D] hover:opacity-90"
                  >
                    Read Breakdown
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={pkg.npmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-3.5 py-2 text-xs font-medium text-[#E6E8EE] hover:border-white/[0.3]"
                  >
                    npm <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {pkg.showcaseUrl ? (
                    <a
                      href={pkg.showcaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-3.5 py-2 text-xs font-medium text-[#8B92A1] hover:border-white/[0.3] hover:text-[#E6E8EE]"
                    >
                      Showcase <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <CaseStudyNav
        prev={{ label: 'Projects', title: 'Barcode & QR ERP Applications', to: '/projects/barcode-qr-erp' }}
        next={{ label: 'Work With Me', title: 'Freelance & Services', to: '/freelance' }}
      />
    </div>
  );
}
