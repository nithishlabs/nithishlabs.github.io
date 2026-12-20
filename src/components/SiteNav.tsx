import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Navbar,
  NavBody,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
} from '@/components/ui/resizable-navbar';
import Magnet from '@/components/Magnet';
import StarBorder from '@/components/StarBorder';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { name: 'Home', link: '/' },
  { name: 'Projects', link: '/projects' },
  { name: 'Packages', link: '/packages' },
  { name: 'Freelance', link: '/freelance' },
];

export function SiteNav() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (target: string) =>
    pathname === target || (target !== '/' && pathname.startsWith(`${target}/`));

  return (
    <Navbar>
      <NavBody>
        <Link
          to="/"
          className="relative z-20 flex items-center gap-2.5 px-2 py-1 text-sm font-medium text-[#E6E8EE] transition-opacity hover:opacity-85"
          aria-label="nithishlabs home"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.14] bg-[#101318]">
            <svg viewBox="0 0 64 64" className="h-4 w-4" fill="none">
              <path
                d="M16 46V18L48 46V18"
                stroke="#E6E8EE"
                strokeWidth="5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          </span>
          <span className="font-mono text-xs tracking-[0.06em] text-[#E6E8EE]">
            nithishlabs
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex flex-row items-center gap-1 text-[13px] font-medium"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.link);
            return (
              <Link
                key={item.link}
                to={item.link}
                className={cn(
                  'relative rounded-full px-3.5 py-1.5 transition-colors',
                  active
                    ? 'bg-white/[0.08] text-white'
                    : 'text-[#8B92A1] hover:bg-white/[0.04] hover:text-[#E6E8EE]',
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="relative z-20 flex items-center gap-2">
          <Magnet padding={36} magnetStrength={4} maxOffset={6}>
            <StarBorder
              as={Link}
              to="/contact"
              radius={9999}
              duration={6}
              glow={0.35}
              trailLength={0.28}
              backgroundColor="#101318"
              textColor="#E6E8EE"
              borderColor="rgba(255,255,255,0.14)"
              color="#E6E8EE"
              className="px-4 py-1.5 text-xs font-medium tracking-wide"
            >
              Contact
            </StarBorder>
          </Magnet>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 text-sm font-medium text-[#E6E8EE]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.14] bg-[#101318]">
              <svg viewBox="0 0 64 64" className="h-4 w-4" fill="none">
                <path
                  d="M16 46V18L48 46V18"
                  stroke="#E6E8EE"
                  strokeWidth="5"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              </svg>
            </span>
            <span className="font-mono text-xs tracking-[0.06em]">nithishlabs</span>
          </Link>
          <MobileNavToggle
            isOpen={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          />
        </MobileNavHeader>

        <MobileNavMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)}>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.link}
              to={item.link}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'w-full rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive(item.link)
                  ? 'bg-white/[0.08] text-white'
                  : 'text-[#8B92A1] hover:bg-white/[0.04] hover:text-[#E6E8EE]',
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-white/[0.16] bg-[#E6E8EE] px-4 py-2.5 text-sm font-medium text-[#090A0D]"
          >
            Direct Mail / Contact
          </Link>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
