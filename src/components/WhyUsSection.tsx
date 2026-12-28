import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layers, ShieldCheck } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/worldBuildingData';

export const WhyUsSection: React.FC = () => {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#F8F6F1] pt-8 pb-0 text-[#0F1F1B]"
      aria-label="Why Choose World Building"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Split Header */}
        <div className="grid grid-cols-1 gap-8 border-t border-[#0F1F1B]/[0.1] pt-16 sm:pt-24 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#52605B]">
              Why Choose World Building
            </p>
            <h2 className="text-[clamp(2.45rem,4.9vw,4.35rem)] font-extrabold leading-[1.01] tracking-[-0.04em] text-[#0F1F1B]">
              We build more than
              <br />
              <span className="text-[#E86A33]">digital solutions.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 lg:pb-2"
          >
            <p className="max-w-[470px] text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#52605B]">
              We pair business-focused thinking with modern engineering—Next.js, cloud
              APIs, mobile platforms, and creative craft—backed by direct, responsive
              support from our Ongole team long after launch.
            </p>
          </motion.div>
        </div>

        {/* 3-Column Bento Highlight Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Card 1: 05 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="flex min-h-[250px] flex-col justify-between rounded-2xl bg-white p-7 sm:p-8 shadow-[0_14px_45px_-20px_rgba(15,31,27,0.12)] ring-1 ring-[#0F1F1B]/[0.05]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52605B]">
                Capabilities
              </span>
              <Layers className="h-5 w-5 text-[#E86A33]" />
            </div>
            <div>
              <div className="text-[clamp(3rem,4.8vw,4.25rem)] font-extrabold leading-none tracking-[-0.045em] text-[#0F1F1B]">
                05
              </div>
              <p className="mt-3 text-[16px] font-bold text-[#0F1F1B]">
                Core IT &amp; Growth Divisions
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#52605B]">
                Digital Marketing, SEO, Web, App, Software.
              </p>
            </div>
          </motion.div>

          {/* Card 2: 360° */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex min-h-[250px] flex-col justify-between rounded-2xl bg-white p-7 sm:p-8 shadow-[0_14px_45px_-20px_rgba(15,31,27,0.12)] ring-1 ring-[#0F1F1B]/[0.05]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52605B]">
                Delivery Model
              </span>
              <Code2 className="h-5 w-5 text-[#E86A33]" />
            </div>
            <div>
              <div className="text-[clamp(3rem,4.8vw,4.25rem)] font-extrabold leading-none tracking-[-0.045em] text-[#0F1F1B]">
                360°
              </div>
              <p className="mt-3 text-[16px] font-bold text-[#0F1F1B]">
                Full-Stack Execution
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#52605B]">
                From strategy and design to deployment and maintenance.
              </p>
            </div>
          </motion.div>

          {/* Card 3: 100% Deep Dark Green Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0F1F1B] p-7 sm:p-8 text-white shadow-[0_24px_60px_-20px_rgba(15,31,27,0.45)]"
          >
            <div className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-[#E86A33]/25 blur-3xl" />

            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#98ABA5]">
                Engineering Promise
              </span>
              <ShieldCheck className="h-5 w-5 text-[#E86A33]" />
            </div>
            <div className="relative">
              <div className="text-[clamp(3rem,4.8vw,4.25rem)] font-extrabold leading-none tracking-[-0.045em] text-white">
                100<span className="text-[#E86A33]">%</span>
              </div>
              <p className="mt-3 text-[16px] font-bold text-white">
                Custom Development
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#B7C7C1]">
                Tailored software, CRM systems, and integrations built to fit your
                workflow—no rigid templates.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Infinite Horizontal Marquee Strip */}
      <div className="mt-20 border-y border-[#0F1F1B]/[0.09] bg-[#EFECE3]/65 py-5 overflow-hidden">
        <div className="wb-marquee-track items-center gap-10 pr-10">
          {repeatedItems.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="whitespace-nowrap text-[14px] sm:text-[15px] font-bold tracking-[-0.015em] text-[#0F1F1B]/85"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
