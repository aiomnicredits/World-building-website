import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { BRAND_CONTACT } from '../data/worldBuildingData';

interface NavbarProps {
  onStartProject: () => void;
  onContact: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#projects', id: 'projects' },
  { label: 'Process', href: '#how-it-works', id: 'how-it-works' },
  { label: 'Why us', href: '#why-us', id: 'why-us' },
  { label: '3D Showcase', href: '#showcase', id: 'showcase' },
  { label: 'Projects', href: '#projects', id: 'projects' },
];

export const Navbar: React.FC<NavbarProps> = ({ onStartProject, onContact }) => {
  const [overDark, setOverDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const checkSurface = () => {
      setScrolled(window.scrollY > 32);

      const probeY = 48;
      const darkIds = ['hero', 'showcase', 'projects', 'footer'];
      let isDark = false;
      for (const id of darkIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isDark = true;
          break;
        }
      }
      setOverDark(isDark);

      const sectionOrder = [
        'footer',
        'estimate',
        'projects',
        'why-us',
        'how-it-works',
        'showcase',
        'hero',
      ];
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) {
          setActiveId(id);
          break;
        }
      }
    };

    checkSurface();
    window.addEventListener('scroll', checkSurface, { passive: true });
    window.addEventListener('resize', checkSurface);
    return () => {
      window.removeEventListener('scroll', checkSurface);
      window.removeEventListener('resize', checkSurface);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Left: Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className={`group inline-flex items-center rounded-full px-2.5 py-1.5 transition-all duration-300 ${
              scrolled
                ? overDark
                  ? 'glass-pill-dark'
                  : 'glass-pill-light shadow-sm'
                : 'bg-transparent'
            }`}
            aria-label="World Building Home"
          >
            <Logo variant={overDark ? 'light' : 'dark'} />
          </a>

          {/* Center: Floating Translucent Pill Nav */}
          <nav
            aria-label="Primary navigation"
            className={`hidden lg:flex items-center gap-1 rounded-full p-1.5 transition-all duration-300 ${
              overDark
                ? 'glass-pill-dark text-white/85'
                : 'glass-pill-light text-[#0F1F1B]/80 shadow-sm'
            }`}
          >
            {NAV_LINKS.map((link) => {
              const showHighlight =
                (link.label === '3D Showcase' && activeId === 'showcase') ||
                (link.label === 'Process' && activeId === 'how-it-works') ||
                (link.label === 'Why us' && activeId === 'why-us') ||
                (link.label === 'Services' && activeId === 'projects');

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-semibold tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap ${
                    showHighlight
                      ? overDark
                        ? 'bg-white/15 text-white'
                        : 'bg-[#0F1F1B] text-white'
                      : overDark
                      ? 'hover:bg-white/10 hover:text-white'
                      : 'hover:bg-[#0F1F1B]/8 hover:text-[#0F1F1B]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Ongole, AP Badge + Contact + Start a Project */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="#footer"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#footer');
              }}
              className={`hidden xl:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold transition-all duration-300 whitespace-nowrap ${
                overDark
                  ? 'glass-pill-dark text-white/90 hover:bg-white/15'
                  : 'glass-pill-light text-[#0F1F1B] hover:bg-white'
              }`}
            >
              <MapPin className="h-3.5 w-3.5 text-[#E86A33]" />
              <span>{BRAND_CONTACT.city}</span>
            </a>

            <button
              type="button"
              onClick={onContact}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                overDark
                  ? 'glass-pill-dark text-white hover:bg-white/15'
                  : 'glass-pill-light text-[#0F1F1B] hover:bg-white'
              }`}
            >
              Contact
            </button>

            <button
              type="button"
              onClick={onStartProject}
              className="rounded-full bg-[#E86A33] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_25px_-8px_rgba(232,106,51,0.75)] transition-all duration-200 hover:bg-[#D45822] hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              Start a Project
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
              overDark ? 'glass-pill-dark text-white' : 'glass-pill-light text-[#0F1F1B]'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl bg-[#0F1F1B]/95 backdrop-blur-xl border border-white/15 p-6 text-white shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-5 border-t border-white/10 pt-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 px-2 text-sm text-[#98ABA5]">
                <MapPin className="h-4 w-4 text-[#E86A33]" />
                <span>{BRAND_CONTACT.city} · {BRAND_CONTACT.phone}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onContact();
                  }}
                  className="rounded-full border border-white/25 py-3 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  Contact
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onStartProject();
                  }}
                  className="rounded-full bg-[#E86A33] py-3 text-sm font-bold text-white hover:bg-[#D45822] cursor-pointer"
                >
                  Start a Project
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
