import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { Reveal, ViewportDivider } from '@/components/Reveal';
import { CaseStudyNav } from '@/components/CaseStudyNav';
import { CASE_STUDIES, CASE_STUDY_ORDER, type CaseStudySlug } from '@/data/projects';

export function ProjectCaseStudyPage({ slug }: { slug: CaseStudySlug }) {
  const study = CASE_STUDIES[slug];
  const currentIndex = CASE_STUDY_ORDER.indexOf(slug);
  const prevSlug = currentIndex > 0 ? CASE_STUDY_ORDER[currentIndex - 1] : undefined;
  const nextSlug =
    currentIndex >= 0 && currentIndex < CASE_STUDY_ORDER.length - 1
      ? CASE_STUDY_ORDER[currentIndex + 1]
      : undefined;

  const gridColsClass =
    study.breakdown.length === 4 ? 'md:auto-rows-[13rem] md:grid-cols-2' : 'md:auto-rows-[12rem] md:grid-cols-3';

  return (
    <article className="mx-auto max-w-5xl px-6 pt-32 pb-24">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8B92A1] transition-colors hover:text-[#E6E8EE]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Projects
      </Link>

      <header className="mt-8">
        <p className="font-mono text-[11px] tracking-[0.2em] text-[#8B92A1] uppercase">
          {study.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.06] font-semibold tracking-tight text-[#F2F4F8] sm:text-5xl">
          {study.title}
        </h1>
        <p className="mt-2 font-mono text-xs tracking-[0.08em] text-[#5F6675] uppercase">
          {study.subtitle}
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#8B92A1]">{study.summary}</p>

        <div className="mt-8 grid grid-cols-2 gap-4 border-y border-white/[0.09] py-6 sm:grid-cols-4">
          {study.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#5F6675] uppercase">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-[#E6E8EE] sm:text-xl">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {study.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.09] bg-[#101318] px-3 py-1 font-mono text-xs text-[#E6E8EE]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {study.modules && study.modules.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-[#E6E8EE]">
            {study.modulesTitle || 'System Surfaces & Modules'}
          </h2>
          {study.modulesSubtitle ? (
            <p className="mt-2 text-sm text-[#8B92A1]">{study.modulesSubtitle}</p>
          ) : null}

          <Tabs defaultValue={study.modules[0].id} className="mt-6">
            <TabsList className="h-auto flex-wrap justify-start gap-1 rounded-xl border border-white/[0.09] bg-[#101318] p-1">
              {study.modules.map((mod) => (
                <TabsTrigger
                  key={mod.id}
                  value={mod.id}
                  className="rounded-lg px-3 py-2 font-mono text-xs text-[#8B92A1] data-[state=active]:bg-[#1A202B] data-[state=active]:text-[#F2F4F8]"
                >
                  {mod.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {study.modules.map((mod) => (
              <TabsContent key={mod.id} value={mod.id} className="mt-5">
                <div className="hairline-frame rounded-xl p-6 sm:p-8">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#5F6675] uppercase">
                    {mod.role}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#E6E8EE]">
                    {mod.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#8B92A1]">
                    {mod.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {mod.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.09] bg-[#090A0D] px-2.5 py-1 font-mono text-xs text-[#E6E8EE]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>
      ) : null}

      <ViewportDivider className="my-14 px-0" />

      <Reveal>
        <h2 className="font-display text-2xl font-semibold text-[#E6E8EE]">
          {study.breakdownTitle}
        </h2>
        <BentoGrid className={`mt-6 ${gridColsClass}`}>
          {study.breakdown.map((block) => (
            <BentoGridItem
              key={block.eyebrow}
              title={block.title}
              description={block.description}
              header={
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#5F6675] uppercase">
                  {block.eyebrow}
                </span>
              }
            />
          ))}
        </BentoGrid>
      </Reveal>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-[#E6E8EE]">
          Engineering Trade-offs & Decisions
        </h2>
        <Accordion type="single" collapsible className="mt-5 border-t border-white/[0.09]">
          {study.tradeoffs.map((item, idx) => (
            <AccordionItem key={item.question} value={`item-${idx}`} className="border-white/[0.09]">
              <AccordionTrigger className="py-5 text-base font-medium text-[#E6E8EE] hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-[#8B92A1]">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <CaseStudyNav
        prev={
          prevSlug
            ? {
                label: 'Previous Case Study',
                title: CASE_STUDIES[prevSlug].title,
                to: `/projects/${prevSlug}`,
              }
            : { label: 'Index', title: 'All Projects', to: '/projects' }
        }
        next={
          nextSlug
            ? {
                label: 'Next Case Study',
                title: CASE_STUDIES[nextSlug].title,
                to: `/projects/${nextSlug}`,
              }
            : { label: 'npm Ecosystem', title: 'Atum Packages Hub', to: '/packages' }
        }
      />
    </article>
  );
}
