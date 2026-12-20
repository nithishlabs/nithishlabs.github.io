import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SpotlightCard from '@/components/SpotlightCard';
import { Reveal, SectionHeader } from '@/components/Reveal';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '@/data/projects';

export function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory>('All');

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <SectionHeader
        eyebrow="Work Index"
        title="Projects, platforms & npm packages."
        description="Filter across enterprise DMS/ETL systems, ERP platforms, mobile field apps, and published Atum npm libraries."
      />

      <Tabs
        value={category}
        onValueChange={(v) => setCategory(v as ProjectCategory)}
        className="mt-10"
      >
        <TabsList className="h-auto flex-wrap justify-start gap-1 rounded-xl border border-white/[0.09] bg-[#101318] p-1">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
            return (
              <TabsTrigger
                key={cat}
                value={cat}
                className="rounded-lg px-3.5 py-2 font-mono text-xs text-[#8B92A1] data-[state=active]:bg-[#1A202B] data-[state=active]:text-[#F2F4F8]"
              >
                {cat}
                <span className="ml-1.5 text-[10px] text-[#5F6675]">{count}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.04}>
            <Link to={project.route} className="block h-full">
              <SpotlightCard
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101318] p-6 transition-colors hover:border-white/[0.2]"
                spotlightColor="rgba(230,232,238,0.14)"
                intensity={0.14}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/[0.1] bg-[#090A0D] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[#8B92A1] uppercase">
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#5F6675] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6E8EE]" />
                  </div>

                  <h2 className="mt-5 font-display text-xl font-semibold text-[#E6E8EE]">
                    {project.title}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-[#5F6675]">{project.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#8B92A1]">{project.summary}</p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  {project.metric ? (
                    <p className="mb-3 font-mono text-xs text-[#E6E8EE]">{project.metric}</p>
                  ) : null}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.07] bg-[#090A0D] px-2 py-0.5 font-mono text-[10px] text-[#8B92A1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
