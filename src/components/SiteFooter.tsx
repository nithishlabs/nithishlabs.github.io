import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/data/profile';
import { PACKAGES } from '@/data/packages';

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.09] bg-[#090A0D]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.25fr]">
        <div className="min-w-0 space-y-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-[#E6E8EE] transition-opacity hover:opacity-85"
          >
            <span className="inline-block h-2 w-2 shrink-0 rounded-[2px] bg-[#E6E8EE]" />
            {SITE.shortName}
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-[#8B92A1]">
            {SITE.name} — {SITE.roleShort} based in {SITE.location}.
          </p>
          <p className="font-mono text-[11px] leading-relaxed text-[#5F6675]">
            {SITE.experience} · {SITE.timezone}
          </p>
        </div>

        <div className="min-w-0">
          <h3 className="mb-3 font-mono text-[11px] tracking-[0.18em] text-[#5F6675] uppercase">
            Index
          </h3>
          <ul className="space-y-2 text-sm leading-snug text-[#8B92A1]">
            <li>
              <Link to="/" className="inline-block transition-colors hover:text-[#E6E8EE]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/projects" className="inline-block transition-colors hover:text-[#E6E8EE]">
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/projects/contentverse-dms"
                className="inline-block transition-colors hover:text-[#E6E8EE]"
              >
                Contentverse Lite / DMS
              </Link>
            </li>
            <li>
              <Link
                to="/projects/cvinsight"
                className="inline-block transition-colors hover:text-[#E6E8EE]"
              >
                CVInsight
              </Link>
            </li>
            <li>
              <Link
                to="/projects/xpert-etl"
                className="inline-block transition-colors hover:text-[#E6E8EE]"
              >
                XPERT ETL
              </Link>
            </li>
            <li>
              <Link
                to="/projects/wms-kubota-escorts-tpi"
                className="inline-block transition-colors hover:text-[#E6E8EE]"
              >
                WMS — Kubota / Escorts / TPI
              </Link>
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <h3 className="mb-3 font-mono text-[11px] tracking-[0.18em] text-[#5F6675] uppercase">
            Published npm
          </h3>
          <ul className="space-y-2 text-sm leading-snug text-[#8B92A1]">
            {PACKAGES.map((pkg) => (
              <li key={pkg.slug}>
                <Link
                  to={pkg.route}
                  className="inline-block transition-colors hover:text-[#E6E8EE]"
                >
                  {pkg.name}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#E6E8EE]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <h3 className="mb-3 font-mono text-[11px] tracking-[0.18em] text-[#5F6675] uppercase">
            Direct
          </h3>
          <ul className="space-y-2 text-sm leading-snug text-[#8B92A1]">
            <li>
              <Link
                to="/freelance"
                className="inline-block transition-colors hover:text-[#E6E8EE]"
              >
                Freelance & Engagement
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="inline-block transition-colors hover:text-[#E6E8EE]"
              >
                Mail Composer
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-block font-mono text-xs leading-relaxed break-all text-[#E6E8EE] transition-opacity hover:opacity-80"
              >
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-x-6 gap-y-2 px-6 py-5 text-xs leading-relaxed text-[#5F6675] sm:flex-row sm:flex-wrap sm:items-center">
          <span>
            © {new Date().getFullYear()} {SITE.name}. Static-prerendered on GitHub Pages.
          </span>
          <span className="font-mono text-[11px] text-[#5F6675]">
            Aceternity UI · React Bits · Animate UI · R3F · Lenis
          </span>
        </div>
      </div>
    </footer>
  );
}
