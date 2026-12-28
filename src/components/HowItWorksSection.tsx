import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Compass, Layers, Rocket, Search } from 'lucide-react';

export const HowItWorksSection: React.FC<{ onStartProject: () => void }> = ({
  onStartProject,
}) => {
  return (
    <section
      id="how-it-works"
      className="relative bg-[#F8F6F1] py-24 sm:py-32 text-[#0F1F1B]"
      aria-label="How It Works"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-[640px]">
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E86A33]">
              How It Works
            </p>
            <h2 className="text-[clamp(2.2rem,4.1vw,3.65rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0F1F1B]">
              A disciplined process from
              <br />
              brief to <span className="text-[#E86A33]">production launch.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onStartProject}
            className="self-start lg:self-end inline-flex items-center gap-2 rounded-full border border-[#0F1F1B]/15 bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#0F1F1B] shadow-sm transition-all hover:bg-[#0F1F1B] hover:text-white cursor-pointer"
          >
            <span>Start a project</span>
            <ArrowRight className="h-4 w-4 text-[#E86A33]" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: Discovery & Strategy */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0 }}
            className="group flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_-20px_rgba(15,31,27,0.14)] ring-1 ring-[#0F1F1B]/[0.05] transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              {/* Mini UI preview of "What are we building?" search bar */}
              <div className="relative overflow-hidden rounded-xl bg-[#0F1F1B] p-5 text-white">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-[#98ABA5]">
                  <span>WB Brief</span>
                  <span className="inline-flex items-center gap-1.5 text-[#FFAD88]">
                    LIVE
                  </span>
                </div>

                <p className="mt-4 text-[18px] font-extrabold tracking-[-0.03em]">
                  What are we building?
                </p>

                <div className="mt-3 flex items-center gap-2 rounded-full border border-[#E86A33]/45 bg-white/10 px-3.5 py-2.5 text-[11.5px] text-white/85">
                  <Search className="h-3.5 w-3.5 text-[#E86A33] shrink-0" />
                  <span className="truncate">Website, App, or Custom CRM...</span>
                  <span className="ml-auto h-3.5 w-0.5 bg-[#E86A33] wb-caret" />
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {['SEO', 'Website Dev', 'App Dev', 'CRM'].map((chip, i) => (
                    <span
                      key={chip}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        i === 1
                          ? 'bg-[#E86A33] text-white'
                          : 'bg-white/10 text-white/75'
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="mt-7 text-[22px] font-extrabold tracking-[-0.03em] text-[#0F1F1B]">
                Discovery &amp; Strategy
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52605B]">
                Share your business goals, target market, and technical requirements. We
                map the architecture, SEO structure, and roadmap before execution begins.
              </p>
            </div>

            <div className="mt-7 flex items-center gap-2 border-t border-[#0F1F1B]/[0.08] pt-4 font-mono text-[11.5px] font-semibold text-[#52605B]">
              <Compass className="h-3.5 w-3.5 text-[#E86A33]" />
              <span>Step 01–02</span>
            </div>
          </motion.article>

          {/* Card 2: Design & Prototyping */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="group flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_-20px_rgba(15,31,27,0.14)] ring-1 ring-[#0F1F1B]/[0.05] transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              {/* Visual 3D preview thumbnail of responsive dark-glass UI & web prototypes */}
              <div className="relative overflow-hidden rounded-xl bg-[#0F1F1B] p-4 ring-1 ring-[#0F1F1B]/[0.06]">
                <svg viewBox="0 0 360 156" className="w-full h-auto" fill="none" aria-hidden="true">
                  {/* Ambient glow */}
                  <ellipse cx="265" cy="40" rx="110" ry="70" fill="#E86A33" fillOpacity="0.22" />
                  {/* Desktop dark-glass prototype frame */}
                  <rect x="12" y="14" width="236" height="128" rx="12" fill="#152A24" stroke="rgba(255,255,255,0.22)" />
                  <rect x="12" y="14" width="236" height="22" rx="12" fill="rgba(255,255,255,0.06)" />
                  <circle cx="26" cy="25" r="3" fill="#E86A33" />
                  <circle cx="36" cy="25" r="3" fill="#F8F6F1" fillOpacity="0.4" />
                  <circle cx="46" cy="25" r="3" fill="#6BC5A3" fillOpacity="0.6" />
                  <rect x="26" y="48" width="96" height="12" rx="4" fill="#F8F6F1" />
                  <rect x="26" y="66" width="74" height="10" rx="4" fill="#E86A33" />
                  <rect x="26" y="88" width="108" height="5" rx="2.5" fill="#98ABA5" fillOpacity="0.55" />
                  <rect x="26" y="106" width="60" height="18" rx="9" fill="#F8F6F1" />
                  <rect x="148" y="48" width="84" height="78" rx="8" fill="#0F1F1B" stroke="rgba(232,106,51,0.45)" />
                  <polygon points="190,62 216,76 216,102 190,116 164,102 164,76" fill="rgba(232,106,51,0.18)" stroke="#E86A33" strokeWidth="1.5" />
                  {/* Overlapping responsive mobile prototype */}
                  <rect x="262" y="24" width="82" height="122" rx="14" fill="#0B1613" stroke="rgba(255,255,255,0.32)" strokeWidth="1.5" />
                  <rect x="270" y="34" width="66" height="102" rx="9" fill="#F8F6F1" />
                  <rect x="278" y="44" width="50" height="32" rx="6" fill="#0F1F1B" />
                  <circle cx="290" cy="60" r="6" fill="#E86A33" />
                  <rect x="278" y="86" width="50" height="14" rx="4" fill="#EFECE3" />
                  <rect x="278" y="106" width="50" height="18" rx="9" fill="#E86A33" />
                </svg>
              </div>

              <h3 className="mt-7 text-[22px] font-extrabold tracking-[-0.03em] text-[#0F1F1B]">
                Design &amp; Prototyping
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52605B]">
                Explore interactive UI/UX prototypes, brand visuals, and responsive
                layouts tailored to your business before full development starts.
              </p>
            </div>

            <div className="mt-7 flex items-center gap-2 border-t border-[#0F1F1B]/[0.08] pt-4 font-mono text-[11.5px] font-semibold text-[#52605B]">
              <Layers className="h-3.5 w-3.5 text-[#E86A33]" />
              <span>Step 03</span>
            </div>
          </motion.article>

          {/* Card 3: Build & Deliver */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="group flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 shadow-[0_14px_45px_-20px_rgba(15,31,27,0.14)] ring-1 ring-[#0F1F1B]/[0.05] transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              {/* Clean digital delivery ticket mockup: DEV -> LIVE */}
              <div className="relative overflow-hidden rounded-xl bg-[#0F1F1B] p-5 text-white">
                <span className="absolute -left-2.5 top-[58%] h-5 w-5 rounded-full bg-white" />
                <span className="absolute -right-2.5 top-[58%] h-5 w-5 rounded-full bg-white" />

                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-[#98ABA5]">
                  <span>WB-RELEASE #2026</span>
                  <span className="inline-flex items-center gap-1 text-[#7CE4B8]">
                    <CheckCircle2 className="h-3 w-3" />
                    VERIFIED
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between px-1">
                  <div>
                    <span className="block font-mono text-[26px] font-extrabold leading-none tracking-[-0.04em]">
                      DEV
                    </span>
                    <span className="mt-1 block text-[10.5px] text-[#98ABA5]">QA &amp; Staging</span>
                  </div>

                  <div className="flex flex-1 items-center gap-1.5 px-3">
                    <span className="h-px flex-1 border-t border-dashed border-white/30" />
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E86A33] text-[12px] font-bold">
                      →
                    </span>
                    <span className="h-px flex-1 border-t border-dashed border-white/30" />
                  </div>

                  <div className="text-right">
                    <span className="block font-mono text-[26px] font-extrabold leading-none tracking-[-0.04em] text-[#FFAD88]">
                      LIVE
                    </span>
                    <span className="mt-1 block text-[10.5px] text-[#98ABA5]">Production CDN</span>
                  </div>
                </div>

                <div className="my-4 border-t border-dashed border-white/20" />

                <div className="flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.1em] text-[#98ABA5]">
                      Status
                    </span>
                    <span className="text-[14.5px] font-bold text-white">
                      Ready for Launch
                    </span>
                  </div>
                  <span className="rounded-full bg-[#E86A33] px-3 py-1 text-[11px] font-bold text-white">
                    Handover ✓
                  </span>
                </div>
              </div>

              <h3 className="mt-7 text-[22px] font-extrabold tracking-[-0.03em] text-[#0F1F1B]">
                Build &amp; Deliver
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52605B]">
                Full-stack engineering for fast websites, mobile apps, custom software,
                and live ad campaigns with strict quality checks and handover support.
              </p>
            </div>

            <div className="mt-7 flex items-center gap-2 border-t border-[#0F1F1B]/[0.08] pt-4 font-mono text-[11.5px] font-semibold text-[#52605B]">
              <Rocket className="h-3.5 w-3.5 text-[#E86A33]" />
              <span>Step 04–05</span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
