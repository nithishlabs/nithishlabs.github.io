import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Terminal } from 'lucide-react';
import { Boxes } from '@/components/ui/background-boxes';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Magnet from '@/components/Magnet';
import StarBorder from '@/components/StarBorder';
import ShinyText from '@/components/ShinyText';
import SpotlightCard from '@/components/SpotlightCard';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { Reveal, SectionHeader, ViewportDivider } from '@/components/Reveal';
import { ViewportCanvas } from '@/components/three/ViewportCanvas';
import {
  EnterprisePipelineFallback,
  EnterprisePipelineScene,
} from '@/components/three/EnterprisePipelineScene';
import {
  EcosystemOrbitalFallback,
  EcosystemOrbitalScene,
  type PackageSlug,
} from '@/components/three/EcosystemOrbitalScene';
import { HeroArtifactScene } from '@/components/three/HeroArtifactScene';
import { useSectionProgress } from '@/lib/scroll';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { SITE } from '@/data/profile';
import { PACKAGES } from '@/data/packages';
import { PROJECTS } from '@/data/projects';

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const pipelineRef = useRef<HTMLElement>(null);
  const ecosystemRef = useRef<HTMLElement>(null);

  const [activePackage, setActivePackage] = useState<PackageSlug>('atum-ui');
  const caps = useDeviceCapabilities();

  // Scrubbed hero camera push-in separating the Aceternity cubes grid
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const cubesScale = useTransform(heroProgress, [0, 1], [1, 1.38]);
  const cubesOpacity = useTransform(heroProgress, [0, 0.85, 1], [0.85, 0.28, 0]);
  const heroCopyY = useTransform(heroProgress, [0, 1], [0, -64]);
  const heroCopyOpacity = useTransform(heroProgress, [0, 0.72], [1, 0]);

  const pipelineProgressRef = useSectionProgress(pipelineRef);
  const ecosystemProgressRef = useSectionProgress(ecosystemRef);

  const selectedWork = PROJECTS.filter((p) => p.featured);

  return (
    <div className="relative bg-[#090A0D]">
      {/* HERO — Aceternity UI Background Boxes (Cubes Grid) */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#090A0D] px-6 pt-24 pb-16"
      >
        <motion.div
          style={caps.prefersReducedMotion ? undefined : { scale: cubesScale, opacity: cubesOpacity }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="pointer-events-auto absolute inset-0">
            <Boxes />
          </div>
          <div className="vignette-mask pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#090A0D] to-transparent" />
        </motion.div>

        <motion.div
          style={caps.prefersReducedMotion ? undefined : { y: heroCopyY, opacity: heroCopyOpacity }}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          {/* Compact precision hardware viewport bridging hero cubes and PBR studio scenes */}
          <div className="mb-6 hidden h-28 w-28 overflow-hidden rounded-full border border-white/[0.1] bg-[#090A0D] shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_50px_-20px_rgba(0,0,0,0.9)] sm:block">
            <ViewportCanvas
              className="h-full w-full"
              camera={{ position: [0, 0.25, 3.65], fov: 36 }}
              enableOnMobile={false}
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-[#0D1016]">
                  <span className="h-8 w-8 rounded-full border border-white/[0.2] bg-[#141820]" />
                </div>
              }
            >
              <HeroArtifactScene />
            </ViewportCanvas>
          </div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.11] bg-[#101318]/90 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E6E8EE]" aria-hidden="true" />
            <ShinyText
              text={`${SITE.location} · ${SITE.experience} Experience`}
              color="#8B92A1"
              shineColor="#E6E8EE"
              speed={4}
              className="font-mono text-[11px] tracking-[0.14em] uppercase"
            />
          </div>

          <h1 className="font-display text-4xl leading-[1.03] font-semibold tracking-[-0.035em] text-[#F2F4F8] sm:text-6xl lg:text-[4.65rem]">
            {SITE.name}
          </h1>

          <p className="mt-5 font-mono text-xs tracking-[0.14em] text-[#9BA3B4] uppercase sm:text-sm">
            {SITE.role}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#8B92A1] sm:text-lg">
            Architecting high-throughput enterprise React/TypeScript platforms, published npm packages
            used across 15+ countries, and scroll-driven WebGL interfaces.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Magnet padding={56} magnetStrength={3.5} maxOffset={8}>
              <StarBorder
                as={Link}
                to="/projects"
                radius={9999}
                duration={5.5}
                glow={0.4}
                backgroundColor="#E6E8EE"
                textColor="#090A0D"
                borderColor="rgba(255,255,255,0.28)"
                color="#FFFFFF"
                className="px-6 py-3 text-sm font-semibold"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </StarBorder>
            </Magnet>

            <Magnet padding={56} magnetStrength={3.5} maxOffset={8}>
              <Link
                to="/freelance"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#101318]/90 px-6 py-3 text-sm font-medium text-[#E6E8EE] backdrop-blur-sm transition-colors hover:border-white/[0.28] hover:bg-[#151A22]"
              >
                Freelance & Availability
                <ArrowUpRight className="h-4 w-4 text-[#8B92A1]" />
              </Link>
            </Magnet>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <a
          href="#enterprise-systems"
          className="relative z-10 mt-16 inline-flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#5F6675] uppercase transition-colors hover:text-[#E6E8EE]"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </section>

      <ViewportDivider />

      {/* BAND 1 — Enterprise Systems (DMS & ETL) + Scrubbed 3D Document Viewer & ETL Rig */}
      <section
        id="enterprise-systems"
        ref={pipelineRef}
        className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Band 01 · Enterprise Systems"
              title="Document platforms & ETL pipelines built for throughput."
              description="Leading frontend architecture at FocusR Consultancy And Technologies across Contentverse, CV Web Lite, CV Insight, CV Core, and XPERT Oracle-to-SAP transfer suites."
            />

            <Reveal delay={0.1} className="mt-8 space-y-3 border-l border-white/[0.12] pl-5 text-sm leading-relaxed text-[#8B92A1]">
              <p>
                Replaced legacy jQuery/JSP monoliths with modular React + TypeScript SPAs, cutting
                initial load times by <span className="font-mono text-[#E6E8EE]">80%</span>.
              </p>
              <p>
                Replaced a commercial third-party viewer SDK with an in-browser React document viewer,
                eliminating <span className="font-mono text-[#E6E8EE]">$1,199/yr</span> in licensing.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/projects/contentverse-dms"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#101318] px-5 py-2.5 text-sm font-medium text-[#E6E8EE] transition-colors hover:border-white/[0.3]"
              >
                Read Contentverse Case Study
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects/xpert-etl"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-[#8B92A1] transition-colors hover:text-[#E6E8EE]"
              >
                XPERT ETL
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="hairline-frame relative aspect-[16/11] w-full overflow-hidden rounded-2xl">
              <ViewportCanvas
                className="h-full w-full"
                camera={{ position: [0.4, 2.7, 6.9], fov: 36 }}
                fallback={<EnterprisePipelineFallback />}
              >
                <EnterprisePipelineScene progressRef={pipelineProgressRef} />
              </ViewportCanvas>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/[0.06] bg-[#090A0D]/75 px-4 py-2.5 font-mono text-[10px] tracking-[0.08em] text-[#8B92A1] backdrop-blur-sm">
                <span className="truncate">80% faster load · $1,199/yr saved · Oracle-to-SAP</span>
                <span className="hidden shrink-0 text-[#5F6675] sm:inline">Scroll to scrub · Drag to orbit</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ViewportDivider />

      {/* BAND 2 — Published npm Ecosystem + Interactive 3D Orbital Stage */}
      <section
        ref={ecosystemRef}
        className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="hairline-frame relative aspect-[5/4] w-full overflow-hidden rounded-2xl">
              <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/[0.09] bg-[#090A0D]/80 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#8B92A1] uppercase backdrop-blur-sm">
                <Box className="h-3 w-3" />
                Click module to focus
              </div>
              <ViewportCanvas
                className="h-full w-full"
                camera={{ position: [0, 0.7, 5.8], fov: 38 }}
                fallback={<EcosystemOrbitalFallback activeSlug={activePackage} />}
              >
                <EcosystemOrbitalScene
                  activeSlug={activePackage}
                  onSelect={setActivePackage}
                  progressRef={ecosystemProgressRef}
                />
              </ViewportCanvas>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeader
              eyebrow="Band 02 · Published npm Ecosystem"
              title="Three production packages under the Atum suite."
              description="Source repositories are private; packages are publicly distributed on npm with live interactive showcases where available."
            />

            {/* Animate UI Tabs driving the 3D Orbital Stage */}
            <Tabs
              value={activePackage}
              onValueChange={(v) => setActivePackage(v as PackageSlug)}
              className="mt-8"
            >
              <TabsList className="w-full justify-start rounded-xl border border-white/[0.09] bg-[#101318] p-1">
                {PACKAGES.map((pkg) => (
                  <TabsTrigger
                    key={pkg.slug}
                    value={pkg.slug}
                    className="flex-1 rounded-lg px-3 py-2 font-mono text-xs text-[#8B92A1] data-[state=active]:bg-[#1A202B] data-[state=active]:text-[#F2F4F8]"
                  >
                    {pkg.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {PACKAGES.map((pkg) => (
                <TabsContent key={pkg.slug} value={pkg.slug} className="mt-5">
                  <SpotlightCard
                    className="rounded-xl border border-white/[0.09] bg-[#101318] p-6"
                    spotlightColor="rgba(230,232,238,0.14)"
                    intensity={0.14}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-[#8B92A1]">{pkg.npmName}</p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#E6E8EE]">
                          {pkg.name}
                        </h3>
                      </div>
                      <span className="rounded-full border border-white/[0.12] bg-[#090A0D] px-2.5 py-1 font-mono text-[11px] text-[#8B92A1]">
                        v{pkg.version}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#8B92A1]">{pkg.tagline}</p>

                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#090A0D] px-3 py-2 font-mono text-xs text-[#E6E8EE]">
                      <Terminal className="h-3.5 w-3.5 shrink-0 text-[#5F6675]" />
                      <span className="truncate">{pkg.installCmd}</span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        to={pkg.route}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E6E8EE] px-4 py-2 text-xs font-semibold text-[#090A0D] transition-opacity hover:opacity-90"
                      >
                        Package Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={pkg.npmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-3.5 py-2 text-xs font-medium text-[#E6E8EE] transition-colors hover:border-white/[0.3]"
                      >
                        npm
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      {pkg.showcaseUrl ? (
                        <a
                          href={pkg.showcaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-3.5 py-2 text-xs font-medium text-[#8B92A1] transition-colors hover:border-white/[0.3] hover:text-[#E6E8EE]"
                        >
                          Live Showcase
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </SpotlightCard>
                </TabsContent>
              ))}
            </Tabs>

            <div className="mt-6">
              <Link
                to="/packages"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B92A1] transition-colors hover:text-[#E6E8EE]"
              >
                View full npm ecosystem hub
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ViewportDivider />

      {/* BAND 3 — Selected Work Index (Editorial Rows) */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Band 03 · Selected Work"
            title="Case studies, enterprise systems & npm packages."
            description="Every major engineering system has its own dedicated route with architecture breakdown, trade-offs, and constraints."
          />
          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-[#E6E8EE] transition-colors hover:border-white/[0.3]"
          >
            All Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 border-t border-white/[0.09]">
          {selectedWork.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <Link
                to={item.route}
                className="group grid grid-cols-1 items-center gap-4 border-b border-white/[0.09] py-7 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:px-3"
              >
                <span className="font-mono text-xs text-[#5F6675] md:col-span-1">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="md:col-span-5">
                  <h3 className="font-display text-xl font-medium text-[#E6E8EE] transition-transform duration-200 group-hover:translate-x-1 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#8B92A1]">{item.subtitle}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 md:col-span-4">
                  <span className="rounded-full border border-white/[0.09] bg-[#101318] px-3 py-1 font-mono text-[11px] text-[#8B92A1]">
                    {item.category}
                  </span>
                  {item.metric ? (
                    <span className="font-mono text-[11px] text-[#9BA3B4]">{item.metric}</span>
                  ) : null}
                </div>
                <div className="flex items-center justify-between md:col-span-2 md:justify-end">
                  <span className="font-mono text-xs text-[#5F6675] md:hidden">{item.year}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#5F6675] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6E8EE]" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ViewportDivider />

      {/* BAND 4 — Freelance & Direct Mail Strip */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <SpotlightCard
          className="rounded-2xl border border-white/[0.09] bg-[#101318] p-8 sm:p-12 lg:p-16"
          spotlightColor="rgba(230,232,238,0.12)"
          intensity={0.14}
        >
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#8B92A1] uppercase">
                Band 04 · Freelance & Direct Mail
              </p>
              <h2 className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-tight text-[#F2F4F8] sm:text-5xl">
                Available for senior React, TypeScript & WebGL builds.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#8B92A1]">
                {SITE.availabilityNote} Reach out directly via the mailto composer or copy the
                address below — no backend forms or tracking middlemen.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <Magnet padding={48} magnetStrength={3.5} maxOffset={6}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E6E8EE] px-6 py-3 text-sm font-semibold text-[#090A0D] transition-opacity hover:opacity-90"
                >
                  Open Mail Composer
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Magnet>
              <CopyEmailButton label="Copy email" />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/[0.09] pt-8 sm:grid-cols-3">
            {[
              {
                title: 'React / TS Architecture',
                desc: 'Legacy-to-modern migrations, state isolation, and design-system foundations.',
              },
              {
                title: 'UI Rescue & Bug-Fixing',
                desc: 'Targeted performance bottlenecks, rendering lags, and production hotfixes.',
              },
              {
                title: 'Interactive 3D / WebGL',
                desc: 'Scroll-scrubbed R3F scenes with DPR caps, reduced-motion, and mobile fallbacks.',
              },
            ].map((service) => (
              <div key={service.title}>
                <h3 className="font-display text-base font-medium text-[#E6E8EE]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#8B92A1]">{service.desc}</p>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
}
