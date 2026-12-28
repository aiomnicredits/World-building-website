import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { HeroStudioScene } from '../three/HeroStudioScene';
import { QUICK_SELECT_CHIPS, TYPING_PROMPTS } from '../data/worldBuildingData';
import { WebGLErrorBoundary, canUseWebGL } from './ErrorBoundary';

interface HeroSectionProps {
  onStartProject: (prompt?: string) => void;
  onExploreServices: () => void;
}

const HeroFallback: React.FC = () => (
  <div className="relative h-full w-full overflow-hidden bg-[#13241F]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(232,106,51,0.35),transparent_55%),radial-gradient(circle_at_25%_80%,rgba(107,197,163,0.18),transparent_50%)]" />
  </div>
);

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProject,
  onExploreServices,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [webglOk, setWebglOk] = useState(true);
  const [activeChip, setActiveChip] = useState('Website Dev');
  const [userQuery, setUserQuery] = useState('');
  const [typedPlaceholder, setTypedPlaceholder] = useState(TYPING_PROMPTS[0]);
  const [laptopInteractive, setLaptopInteractive] = useState(false);

  useEffect(() => {
    setWebglOk(canUseWebGL());
  }, []);

  useEffect(() => {
    let promptIdx = 0;
    let charIdx = 0;
    const interval = window.setInterval(() => {
      const prompt = TYPING_PROMPTS[promptIdx];
      charIdx += 1;
      if (charIdx > prompt.length + 14) {
        charIdx = 0;
        promptIdx = (promptIdx + 1) % TYPING_PROMPTS.length;
      }
      setTypedPlaceholder(prompt.slice(0, Math.min(charIdx, prompt.length)));
    }, 65);
    return () => window.clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      scrollProgressRef.current = v;
      const shouldBeInteractive = v >= 0.48 && v <= 0.88;
      setLaptopInteractive((prev) => (prev === shouldBeInteractive ? prev : shouldBeInteractive));
    });
  }, [scrollYProgress]);

  const heroCopyOpacity = useTransform(scrollYProgress, [0, 0.22, 0.34], [1, 0.7, 0]);
  const heroCopyY = useTransform(scrollYProgress, [0, 0.34], [0, -38]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  const laptopOverlayOpacity = useTransform(scrollYProgress, [0.46, 0.56, 0.84, 0.96], [0, 1, 1, 0]);
  const laptopOverlayScale = useTransform(scrollYProgress, [0.46, 0.58, 0.88, 0.99], [0.88, 1, 1.03, 1.15]);
  const laptopBackdropOpacity = useTransform(scrollYProgress, [0.44, 0.56, 0.88, 0.98], [0, 1, 1, 1]);
  const transitionCurtainOpacity = useTransform(scrollYProgress, [0.84, 1], [0, 1]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = userQuery.trim() || `${activeChip} project for my business`;
    onStartProject(query);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[240vh] w-full bg-[#0F1F1B]"
      aria-label="World Building 3D Studio Hero"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#17211E]">
        {/* Full-bleed interactive 3D studio scene */}
        <div className="absolute inset-0">
          {webglOk ? (
            <WebGLErrorBoundary fallback={<HeroFallback />}>
              <HeroStudioScene
                scrollProgressRef={scrollProgressRef}
                activeChip={activeChip}
              />
            </WebGLErrorBoundary>
          ) : (
            <HeroFallback />
          )}
        </div>

        {/* Rich warm-forest edge vignette for razor-sharp headline contrast */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(15,31,27,0.44) 0%, rgba(15,31,27,0.06) 34%, rgba(15,31,27,0.28) 65%, rgba(15,31,27,0.82) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 22% 76%, rgba(15,31,27,0.86) 0%, rgba(15,31,27,0.5) 38%, rgba(15,31,27,0) 68%)',
          }}
        />

        {/* Phase 1: Bottom-Left Hero Copy & CTAs */}
        <motion.div
          style={{ opacity: heroCopyOpacity, y: heroCopyY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-20"
        >
          <div className="pointer-events-auto max-w-[660px]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0F1F1B]/55 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
              <span>IT · Software Engineering · Digital Marketing · Ongole</span>
            </div>

            <h1 className="hero-text-shadow text-[clamp(2.65rem,5.4vw,4.95rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
              Digital ideas.
              <br />
              <span className="text-[#F8F6F1]">Powerful execution.</span>
            </h1>

            <p className="hero-text-shadow mt-5 max-w-[540px] text-[15.5px] sm:text-[17px] leading-[1.6] text-white/88 font-medium">
              Most digital breakthroughs start at a desk like this one. World Building
              delivers websites, mobile apps, custom software, SEO, and performance marketing.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onStartProject()}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[14.5px] font-bold text-[#0F1F1B] shadow-[0_18px_40px_-10px_rgba(0,0,0,0.4)] transition-all duration-200 hover:bg-[#F8F6F1] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 text-[#E86A33]" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 hover:border-white/55 cursor-pointer"
              >
                <span>Explore services</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom center scroll micro-text */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1.5 text-white/75"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] flex items-center gap-1.5">
            Scroll to begin
            <ArrowDown className="h-3.5 w-3.5 text-[#E86A33] animate-bounce" />
          </span>
        </motion.div>

        {/* Phase 2: Solid Dark Minimalist Backdrop inside Laptop Zoom */}
        <motion.div
          style={{ opacity: laptopBackdropOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-[#091411]"
        >
          <svg
            className="h-full w-full opacity-28"
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            {[160, 250, 350, 470, 610, 760].map((r, i) => (
              <ellipse
                key={i}
                cx="720"
                cy="460"
                rx={r * 1.45}
                ry={r * 0.65}
                stroke={i % 2 === 0 ? '#E86A33' : '#3C6256'}
                strokeWidth="1"
                strokeOpacity={0.38 - i * 0.04}
                transform="rotate(-4 720 460)"
              />
            ))}
          </svg>
        </motion.div>

        {/* Phase 2: Interactive Laptop Screen Overlay */}
        <motion.div
          style={{ opacity: laptopOverlayOpacity, scale: laptopOverlayScale }}
          className={`absolute inset-0 z-30 flex items-center justify-center px-5 ${
            laptopInteractive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="w-full max-w-[780px] text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E86A33]/35 bg-[#E86A33]/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFAD88]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Full-Stack Digital Studio</span>
            </div>

            <h2 className="text-[clamp(2.25rem,5vw,4.1rem)] font-extrabold tracking-[-0.04em] text-white leading-[1.05]">
              What are we building?
            </h2>

            <p className="mx-auto mt-3 max-w-[520px] text-[15px] text-[#98ABA5]">
              Share your idea—a corporate portal, mobile app, custom CRM, or SEO &amp;
              performance campaign—and our Ongole team will scope it cleanly.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-[680px] items-center gap-2 rounded-full border border-[#E86A33]/48 bg-white/[0.08] p-2 pl-6 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] transition-colors focus-within:border-[#E86A33]"
            >
              <input
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder={typedPlaceholder}
                aria-label="What are we building?"
                className="w-full bg-transparent text-[15px] sm:text-[17px] font-medium text-white placeholder:text-white/75 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#E86A33] px-6 py-3 text-[14px] font-bold text-white transition-all hover:bg-[#D45822] hover:scale-[1.02] cursor-pointer whitespace-nowrap"
              >
                Start →
              </button>
            </form>

            {/* Quick-select filter chips */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {QUICK_SELECT_CHIPS.map((chip) => {
                const isActive = chip === activeChip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setActiveChip(chip);
                      setUserQuery(`${chip} — custom scope for my business`);
                    }}
                    className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#E86A33] text-white shadow-[0_8px_22px_-6px_rgba(232,106,51,0.75)]'
                        : 'border border-white/18 bg-white/[0.06] text-white/85 hover:bg-white/[0.14]'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[#98ABA5]/75">
              Scroll to enter Enterprise 3D Architecture ↓
            </div>
          </div>
        </motion.div>

        {/* Seamless transition curtain out of laptop screen */}
        <motion.div
          style={{ opacity: transitionCurtainOpacity }}
          className="pointer-events-none absolute inset-0 z-40 bg-[#0F1F1B]"
        />
      </div>
    </section>
  );
};
