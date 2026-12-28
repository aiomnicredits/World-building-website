import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

interface InquiryCTASectionProps {
  onSubmitPrompt: (prompt: string) => void;
}

export const InquiryCTASection: React.FC<InquiryCTASectionProps> = ({
  onSubmitPrompt,
}) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitPrompt(prompt.trim() || 'Custom CRM or website development');
  };

  return (
    <section
      id="estimate"
      className="relative overflow-hidden bg-[#F8F6F1] py-28 sm:py-36 text-[#0F1F1B]"
      aria-label="Start Your Project"
    >
      {/* Subtle Vector Topographic Contour Lines across Light Cream Background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.4]"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {[120, 200, 290, 390, 500, 620, 760].map((r, i) => (
          <ellipse
            key={i}
            cx="720"
            cy="315"
            rx={r * 1.38}
            ry={r * 0.44}
            stroke={i === 2 ? '#E86A33' : '#C9C2B2'}
            strokeOpacity={i === 2 ? 0.28 : 0.65}
            strokeWidth="1.1"
            transform="rotate(-3 720 315)"
          />
        ))}
        <path
          d="M-60 90 C 260 150, 480 40, 820 110 C 1100 170, 1290 80, 1520 120"
          stroke="#C9C2B2"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <path
          d="M-60 540 C 280 470, 520 570, 860 500 C 1120 450, 1300 540, 1520 500"
          stroke="#C9C2B2"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
      </svg>

      <div className="relative mx-auto max-w-[920px] px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
        >
          <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#52605B]">
            Ongole, AP · Direct Engineering Team
          </p>

          <h2 className="text-[clamp(2.65rem,5.4vw,4.7rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#0F1F1B]">
            Ready to build
            <br />
            <span className="text-[#E86A33]">your next project?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[520px] text-[15.5px] leading-[1.6] text-[#52605B]">
            Tell us what you are planning—a corporate website, mobile app, custom CRM,
            or growth campaign—and get a clear roadmap and proposal.
          </p>

          {/* Centered Floating White Pill Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-[650px] flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-3xl sm:rounded-full bg-white p-2 shadow-[0_24px_65px_-20px_rgba(15,31,27,0.22)] ring-1 ring-[#0F1F1B]/[0.08] transition-all focus-within:ring-2 focus-within:ring-[#E86A33]/50"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder='Try "Custom CRM or website development..."'
              aria-label="Describe your project"
              className="w-full bg-transparent px-5 py-3 text-[15.5px] font-medium text-[#0F1F1B] placeholder:text-[#52605B]/70 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#E86A33] px-7 py-3.5 text-[14.5px] font-bold text-white shadow-[0_12px_28px_-10px_rgba(232,106,51,0.85)] transition-all hover:bg-[#D45822] hover:scale-[1.02] active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              <span>Get quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Three Trust Micro-Badges */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[13px] font-semibold text-[#52605B]">
            {[
              'Direct Ongole team support',
              'Phone & WhatsApp assistance',
              'Post-launch maintenance',
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0F1F1B]/[0.07] text-[#E86A33]">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
