import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Copy, Lock, Terminal } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { Reveal, ViewportDivider } from '@/components/Reveal';
import { CaseStudyNav } from '@/components/CaseStudyNav';
import Magnet from '@/components/Magnet';
import { PACKAGES } from '@/data/packages';

export function PackageDetailPage({ slug }: { slug: 'atum-ui' | 'atum-icons' | 'atum-localization' }) {
  const pkgIndex = PACKAGES.findIndex((p) => p.slug === slug);
  const pkg = PACKAGES[pkgIndex];
  const prevPkg = pkgIndex > 0 ? PACKAGES[pkgIndex - 1] : undefined;
  const nextPkg = pkgIndex < PACKAGES.length - 1 ? PACKAGES[pkgIndex + 1] : undefined;
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText(pkg.installCmd);
    } catch {
      // Clipboard fallback ignored
    }
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <article className="mx-auto max-w-5xl px-6 pt-32 pb-24">
      <Link
        to="/packages"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8B92A1] transition-colors hover:text-[#E6E8EE]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Packages
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#8B92A1] uppercase">
            Published npm Package · v{pkg.version}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#101318] px-3 py-1 font-mono text-[10px] text-[#8B92A1]">
            <Lock className="h-3 w-3" />
            Private source repository
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl leading-[1.06] font-semibold tracking-tight text-[#F2F4F8] sm:text-5xl">
          {pkg.name}
        </h1>
        <p className="mt-2 font-mono text-sm text-[#8B92A1]">{pkg.npmName}</p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#8B92A1]">{pkg.summary}</p>

        {/* Install bar + verified links ONLY (npm & live showcase) */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyInstall}
            className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.12] bg-[#101318] px-4 py-2.5 font-mono text-xs text-[#E6E8EE] transition-colors hover:border-white/[0.25]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#5F6675]" />
            <span>{pkg.installCmd}</span>
            {copiedCmd ? <Check className="h-3.5 w-3.5 text-[#E6E8EE]" /> : <Copy className="h-3.5 w-3.5 text-[#5F6675]" />}
          </button>

          <Magnet padding={40} magnetStrength={4} maxOffset={6}>
            <a
              href={pkg.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E6E8EE] px-5 py-2.5 text-sm font-semibold text-[#090A0D] hover:opacity-90"
            >
              View on npm
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnet>

          {pkg.showcaseUrl ? (
            <a
              href={pkg.showcaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-[#E6E8EE] transition-colors hover:border-white/[0.3]"
            >
              {pkg.showcaseLabel || 'Live Showcase'}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : null}
        </div>

        <p className="mt-3 text-xs text-[#5F6675]">{pkg.visibilityNote}</p>
      </header>

      {pkg.companionTool ? (
        <section className="mt-6 rounded-xl border border-white/[0.09] bg-[#101318] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#5F6675] uppercase">
                Companion CLI Pipeline
              </p>
              <h2 className="mt-1 font-mono text-base font-medium text-[#E6E8EE]">
                {pkg.companionTool.name} (v{pkg.companionTool.version})
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#8B92A1]">
                {pkg.companionTool.description}
              </p>
            </div>
            <a
              href={pkg.companionTool.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-4 py-2 text-xs font-medium text-[#E6E8EE] hover:border-white/[0.3]"
            >
              npm <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      ) : null}

      {pkg.futureDirection ? (
        <section className="mt-10 rounded-xl border border-white/[0.12] bg-[#101318] p-6">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#8B92A1] uppercase">
            Architecture Direction
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-[#E6E8EE]">
            {pkg.futureDirection.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#8B92A1]">
            {pkg.futureDirection.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {pkg.futureDirection.stack.map((s) => (
              <span
                key={s}
                className="rounded border border-white/[0.09] bg-[#090A0D] px-2.5 py-1 font-mono text-xs text-[#E6E8EE]"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      <ViewportDivider className="my-14 px-0" />

      <Reveal>
        <h2 className="font-display text-2xl font-semibold text-[#E6E8EE]">Architecture Breakdown</h2>
        <BentoGrid className="mt-6 md:auto-rows-[12rem] md:grid-cols-3">
          {pkg.architecture.map((block, i) => (
            <BentoGridItem
              key={block.title}
              title={block.title}
              description={block.body}
              header={<span className="font-mono text-xs text-[#5F6675]">0{i + 1}</span>}
            />
          ))}
        </BentoGrid>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="hairline-frame rounded-xl p-6">
          <h3 className="font-display text-lg font-semibold text-[#E6E8EE]">Highlights</h3>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#8B92A1]">
            {pkg.highlights.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div className="hairline-frame rounded-xl p-6">
          <h3 className="font-display text-lg font-semibold text-[#E6E8EE]">Trade-offs</h3>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#8B92A1]">
            {pkg.tradeoffs.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <CaseStudyNav
        prev={
          prevPkg
            ? { label: 'Previous Package', title: prevPkg.name, to: prevPkg.route }
            : { label: 'Hub', title: 'All Packages', to: '/packages' }
        }
        next={
          nextPkg
            ? { label: 'Next Package', title: nextPkg.name, to: nextPkg.route }
            : { label: 'Work With Me', title: 'Freelance & Services', to: '/freelance' }
        }
      />
    </article>
  );
}
