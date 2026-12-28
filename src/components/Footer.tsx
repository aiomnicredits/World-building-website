import React, { useState } from 'react';
import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { BRAND_CONTACT, FOOTER_LINKS } from '../data/worldBuildingData';

interface FooterProps {
  onStartProject: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onStartProject }) => {
  const [contactValue, setContactValue] = useState('');
  const [connected, setConnected] = useState(false);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactValue.trim()) return;
    setConnected(true);
    setContactValue('');
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    if (label === 'Start a Project') {
      e.preventDefault();
      onStartProject();
      return;
    }
    if (href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer
      id="footer"
      className="relative bg-[#0F1F1B] text-white border-t border-white/[0.08]"
      aria-label="Footer"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Brand Column */}
          <div className="lg:col-span-5">
            <Logo variant="light" />

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11.5px] text-[#98ABA5]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#E86A33]" />
                {BRAND_CONTACT.city}
              </span>
              <span className="opacity-35">·</span>
              <span>{BRAND_CONTACT.coordinates}</span>
            </div>

            <p className="mt-4 max-w-[400px] text-[14.5px] font-semibold leading-[1.6] text-white/90">
              Digital Marketing, SEO, Websites, Mobile Apps &amp; Custom Software
            </p>
            <p className="mt-2 max-w-[400px] text-[13px] leading-[1.6] text-[#98ABA5]">
              {BRAND_CONTACT.address}
            </p>

            {/* Callback / Email Signup */}
            <form onSubmit={handleConnect} className="mt-6 max-w-[420px]">
              <label className="mb-2 block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#98ABA5]">
                Request a callback or project brief
              </label>
              {connected ? (
                <div className="flex items-center gap-2.5 rounded-full border border-[#7CE4B8]/30 bg-[#172E28] px-4 py-3 text-[13.5px] font-semibold text-[#7CE4B8]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Connected! Our Ongole team will reach out shortly.</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] p-1.5 focus-within:border-[#E86A33]/70">
                  <input
                    type="text"
                    required
                    value={contactValue}
                    onChange={(e) => setContactValue(e.target.value)}
                    placeholder="Phone number or email..."
                    aria-label="Phone number or email"
                    className="w-full bg-transparent px-3.5 py-2 text-[13.5px] text-white placeholder:text-white/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#E86A33] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#D45822] cursor-pointer"
                  >
                    Connect
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Right Multi-Column Links */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:col-span-7 lg:pl-8">
            {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/55">
                  {heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href, link.label)}
                        className="text-[13.5px] font-medium text-[#D1E0DA] transition-colors hover:text-[#E86A33]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Contact Bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/[0.08] pt-7 text-[12.5px] text-[#98ABA5]">
          <p>
            © {new Date().getFullYear()} WORLD BUILDING. All rights reserved. Ongole, Andhra Pradesh.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={BRAND_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#E86A33] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#E86A33]" />
              {BRAND_CONTACT.phone}
            </a>
            <a
              href={BRAND_CONTACT.website}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              worldbuilding.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
