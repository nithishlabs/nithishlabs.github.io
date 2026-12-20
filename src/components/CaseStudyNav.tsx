import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface NavLinkItem {
  label: string;
  title: string;
  to: string;
}

export function CaseStudyNav({ prev, next }: { prev?: NavLinkItem; next?: NavLinkItem }) {
  return (
    <div className="mt-20 grid grid-cols-1 gap-4 border-t border-white/[0.09] pt-10 sm:grid-cols-2">
      {prev ? (
        <Link
          to={prev.to}
          className="group flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#101318] p-5 transition-colors hover:border-white/[0.2]"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-[#8B92A1] uppercase">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            {prev.label}
          </span>
          <span className="mt-3 font-display text-lg font-medium text-[#E6E8EE]">{prev.title}</span>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          to={next.to}
          className="group flex flex-col items-end justify-between rounded-xl border border-white/[0.09] bg-[#101318] p-5 text-right transition-colors hover:border-white/[0.2]"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-[#8B92A1] uppercase">
            {next.label}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-3 font-display text-lg font-medium text-[#E6E8EE]">{next.title}</span>
        </Link>
      ) : null}
    </div>
  );
}
