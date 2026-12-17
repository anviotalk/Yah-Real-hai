import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'projects', label: 'Works' },
  { id: 'practice', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Inquire' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#1d1d1f] focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="text-[15px] font-semibold tracking-[-0.02em] whitespace-nowrap">
            Global Architects
          </span>
        </a>

        {/* Zone 2: 4 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 text-[13px] font-normal text-[#6e6e73] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1d1d1f] focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden rounded-lg bg-[#1d1d1f] px-4 py-1.5 text-[12px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#c81e1e] focus-visible:outline-2 focus-visible:outline-[#c81e1e] sm:inline-flex"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#1d1d1f] transition-colors hover:bg-black/[0.04] md:hidden focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-black/[0.06] bg-white/95 px-6 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="flex min-h-[44px] items-center border-b border-black/[0.05] text-sm font-medium text-[#1d1d1f] hover:text-[#c81e1e]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-3 min-h-[44px] w-full rounded-lg bg-[#1d1d1f] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#c81e1e]"
            >
              Book Consultation
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
