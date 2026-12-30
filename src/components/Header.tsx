import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO, type PageId } from '../data/store';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'cms', label: 'Portfolio CMS' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DBE2DC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer rounded-md focus-visible:outline-[#B0821A] shrink-0"
          aria-label="Beautiful Gate Solar — Return to home page"
        >
          <BrandLogo />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0D3B2C]'
                    : 'text-[#4B5B52] hover:text-[#0D3B2C]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C99726] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary click-to-call action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-md bg-[#0D3B2C] text-white text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#14503C] transition-colors duration-150 tabular-nums"
            aria-label={`Call Beautiful Gate Solar on ${COMPANY_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-[#E4BD57] shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>

          <a
            href={COMPANY_INFO.phoneHref}
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#0D3B2C] text-[#E4BD57] hover:bg-[#14503C] transition-colors"
            aria-label={`Call Beautiful Gate Solar on ${COMPANY_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DBE2DC] text-[#0D3B2C] hover:bg-[#F4F7F5] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#DBE2DC] bg-white px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F4F7F5] text-[#0D3B2C]'
                    : 'text-[#4B5B52] hover:bg-[#F7F8F5] hover:text-[#0D3B2C]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#DBE2DC]">
            <a
              href={COMPANY_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#0D3B2C] text-white text-sm font-medium tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E4BD57]" aria-hidden="true" />
              Call {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
