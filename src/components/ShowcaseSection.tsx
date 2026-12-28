import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Move3D } from 'lucide-react';
import { CAPABILITY_SHOWCASE } from '../data/worldBuildingData';
import { CapabilityId, CapabilitySpec } from '../types';
import { EnterpriseShowcaseScene } from '../three/EnterpriseShowcaseScene';
import { WebGLErrorBoundary, canUseWebGL } from './ErrorBoundary';

interface ShowcaseSectionProps {
  activeCapability: CapabilityId;
  onSelectCapability: (id: CapabilityId) => void;
  onViewDetails: (spec: CapabilitySpec) => void;
}

const ShowcaseFallback: React.FC = () => (
  <div className="relative h-full w-full bg-[#0F1F1B]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(232,106,51,0.32),transparent_55%),radial-gradient(circle_at_24%_70%,rgba(107,197,163,0.16),transparent_50%)]" />
  </div>
);

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  activeCapability,
  onSelectCapability,
  onViewDetails,
}) => {
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    setWebglOk(canUseWebGL());
  }, []);

  return (
    <section
      id="showcase"
      className="relative h-[94vh] min-h-[720px] max-h-[960px] w-full overflow-hidden bg-[#0F1F1B]"
      aria-label="Enterprise Digital Architecture 3D Showcase"
    >
      {/* Full-bleed atmospheric 3D digital horizon */}
      <div className="absolute inset-0 cursor-grab active:cursor-grabbing">
        {webglOk ? (
          <WebGLErrorBoundary fallback={<ShowcaseFallback />}>
            <EnterpriseShowcaseScene activeCapability={activeCapability} />
          </WebGLErrorBoundary>
        ) : (
          <ShowcaseFallback />
        )}
      </div>

      {/* Vignettes for sharp typography legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(9,20,17,0.82) 0%, rgba(9,20,17,0.36) 48%, rgba(9,20,17,0.1) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,20,17,0.5) 0%, rgba(9,20,17,0) 24%, rgba(9,20,17,0.2) 64%, rgba(9,20,17,0.92) 100%)',
        }}
      />

      {/* Top Subtle Interaction Pill */}
      <div className="pointer-events-none absolute top-20 sm:top-24 inset-x-0 z-10 mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0F1F1B]/60 px-4 py-2 text-[12px] font-semibold text-white/90 backdrop-blur-md">
          <Move3D className="h-4 w-4 text-[#E86A33]" />
          <span>Drag to orbit 3D architecture</span>
        </div>

        <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0F1F1B]/55 px-4 py-2 font-mono text-[11px] text-[#98ABA5] backdrop-blur-md">
          <Cpu className="h-3.5 w-3.5 text-[#E86A33]" />
          <span>Interactive WebGL · 60fps</span>
        </div>
      </div>

      {/* Center-Left Large Crisp White Headline */}
      <div className="pointer-events-none absolute top-[28%] sm:top-[30%] inset-x-0 z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="max-w-[540px]"
        >
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFAD88]">
            3D Capability Showcase
          </p>
          <h2 className="hero-text-shadow text-[clamp(2.4rem,4.7vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
            Enterprise Digital
            <br />
            Architecture.
          </h2>
          <p className="hero-text-shadow mt-4 max-w-[440px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-white/80">
            Select any capability below to inspect how we engineer scalable web portals,
            refined mobile experiences, and automated custom software ecosystems.
          </p>
        </motion.div>
      </div>

      {/* Bottom 3 Floating Dark Glassmorphism Capability Cards */}
      <div className="absolute inset-x-0 bottom-5 sm:bottom-8 z-20 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {CAPABILITY_SHOWCASE.map((cap, idx) => {
            const isActive = cap.id === activeCapability;
            return (
              <motion.article
                key={cap.id}
                onClick={() => onSelectCapability(cap.id)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className={`glass-card-dark group relative flex flex-col justify-between rounded-2xl p-4 sm:p-5 text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[#E86A33]/90 ring-1 ring-[#E86A33]/50 bg-[#0F1F1B]/84'
                    : 'hover:border-white/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#98ABA5]">
                      0{idx + 1} · {isActive ? 'Active 3D' : 'Switch'}
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10.5px] text-white/85">
                      {cap.timeline}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[18px] sm:text-[19px] font-bold tracking-[-0.025em] text-white">
                    {cap.name}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#B7C7C1]">
                    {cap.scopeLine}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                  <span className="font-mono text-[11px] text-[#98ABA5] truncate">
                    {cap.architecture.split('+')[0].trim()}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCapability(cap.id);
                      onViewDetails(cap);
                    }}
                    className="rounded-full bg-white px-4 py-2 text-[12.5px] font-bold text-[#0F1F1B] transition-all duration-200 hover:bg-[#E86A33] hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    View details
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
