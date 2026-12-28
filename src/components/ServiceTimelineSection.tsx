import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_TIMELINE_ITEMS } from '../data/worldBuildingData';
import { ServiceTimelineItem } from '../types';
import { ServiceArtwork } from './ServiceArtwork';

interface ServiceTimelineSectionProps {
  onSelectService: (item: ServiceTimelineItem) => void;
}

const WINDING_PATH_D =
  'M 500 18 C 500 130, 310 180, 310 320 C 310 470, 690 500, 690 660 C 690 820, 310 860, 310 1020 C 310 1180, 690 1220, 690 1380 C 690 1540, 310 1580, 310 1740 C 310 1900, 690 1940, 690 2100 C 690 2220, 500 2265, 500 2360';

export const ServiceTimelineSection: React.FC<ServiceTimelineSectionProps> = ({
  onSelectService,
}) => {
  const roadRef = useRef<HTMLDivElement>(null);
  const pathMeasureRef = useRef<SVGPathElement>(null);
  const [markerPos, setMarkerPos] = useState({ x: 500, y: 18 });

  const { scrollYProgress } = useScroll({
    target: roadRef,
    offset: ['start 72%', 'end 75%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const updateMarker = (v: number) => {
      const path = pathMeasureRef.current;
      if (!path) return;
      const total = path.getTotalLength();
      const dist = Math.max(0, Math.min(total, v * total));
      const pt = path.getPointAtLength(dist);
      setMarkerPos({ x: pt.x, y: pt.y });
    };
    updateMarker(scrollYProgress.get());
    return scrollYProgress.on('change', updateMarker);
  }, [scrollYProgress]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0F1F1B] py-24 sm:py-32 text-white"
      aria-label="Services and Delivery Timeline"
    >
      {/* Subtle Topographic Contour Lines Background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
        viewBox="0 0 1440 2400"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {[
          'M-100 200 Q 320 80, 720 220 T 1560 170',
          'M-100 310 Q 340 180, 730 330 T 1560 280',
          'M-120 780 Q 300 620, 700 810 T 1560 720',
          'M-120 890 Q 310 730, 720 920 T 1560 830',
          'M-100 1420 Q 350 1270, 760 1450 T 1560 1370',
          'M-100 1530 Q 360 1380, 770 1560 T 1560 1480',
          'M-100 1980 Q 350 1830, 760 2010 T 1560 1930',
        ].map((d, i) => (
          <path key={i} d={d} stroke="#8EA89F" strokeWidth="1.2" />
        ))}
        <ellipse cx="1190" cy="480" rx="220" ry="120" stroke="#E86A33" strokeOpacity="0.4" strokeWidth="1" />
        <ellipse cx="220" cy="1260" rx="240" ry="130" stroke="#E86A33" strokeOpacity="0.35" strokeWidth="1" />
        <ellipse cx="1180" cy="1860" rx="210" ry="110" stroke="#8EA89F" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42 }}
            className="max-w-[680px]"
          >
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#98ABA5]">
              Services &amp; Capabilities · World Building
            </p>
            <h2 className="text-[clamp(2.35rem,4.7vw,4.15rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
              From concept to{' '}
              <span className="text-[#E86A33]">production delivery</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="max-w-[350px] text-[14.5px] leading-[1.65] text-[#98ABA5]"
          >
            Scroll down the path to explore all 5 core IT, engineering, and marketing
            divisions plus our flagship Enterprise Dark-Glass Corporate Portal demo.
          </motion.p>
        </div>

        {/* Winding SVG Road + Alternating Service Cards */}
        <div ref={roadRef} className="relative mt-16 lg:mt-24">
          {/* Desktop Winding Road SVG */}
          <svg
            className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 mx-auto h-full w-full max-w-[1000px]"
            viewBox="0 0 1000 2380"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={pathMeasureRef}
              d={WINDING_PATH_D}
              stroke="rgba(255,255,255,0.13)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d={WINDING_PATH_D}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.5"
              strokeDasharray="10 14"
              strokeLinecap="round"
            />
            <motion.path
              d={WINDING_PATH_D}
              stroke="#E86A33"
              strokeWidth="7"
              strokeLinecap="round"
              style={{ pathLength }}
            />
            {/* Minimalist animated marker traveling along the curve */}
            <g transform={`translate(${markerPos.x}, ${markerPos.y})`}>
              <circle r="24" fill="#E86A33" opacity="0.22" />
              <circle r="13" fill="#0F1F1B" stroke="#E86A33" strokeWidth="3.5" />
              <circle r="5" fill="#F8F6F1" />
            </g>
          </svg>

          {/* Mobile Vertical Track Line */}
          <div className="lg:hidden absolute left-4 top-2 bottom-2 w-0.5 bg-white/15" aria-hidden="true">
            <motion.div
              className="w-full bg-[#E86A33] origin-top"
              style={{ scaleY: scrollYProgress, height: '100%' }}
            />
          </div>

          <div className="relative flex flex-col gap-12 lg:gap-20 pl-10 lg:pl-0">
            {SERVICE_TIMELINE_ITEMS.map((item) => {
              const isLeft = item.side === 'left';
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6"
                >
                  {/* Desktop milestone pill along road */}
                  <div className="hidden lg:flex absolute -top-9 left-1/2 -translate-x-1/2 z-10 items-center gap-2 rounded-full border border-white/15 bg-[#162923]/95 px-3.5 py-1 font-mono text-[11px] font-medium text-[#D1E0DA] backdrop-blur-md shadow-lg">
                    <span>{item.milestoneLabel}</span>
                  </div>

                  {/* Mobile node dot */}
                  <span
                    className="lg:hidden absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full bg-[#E86A33] ring-4 ring-[#0F1F1B]"
                    aria-hidden="true"
                  />

                  {/* White Rounded Floating Card */}
                  <motion.article
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`group overflow-hidden rounded-2xl bg-white text-[#0F1F1B] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1 ${
                      isLeft
                        ? 'lg:col-span-5 lg:col-start-1'
                        : 'lg:col-span-5 lg:col-start-8'
                    }`}
                  >
                    {/* Crisp Editorial Dark-Glass Visual */}
                    <div className="relative h-[200px] sm:h-[215px] w-full overflow-hidden">
                      <ServiceArtwork id={item.id} className="transition-transform duration-700 group-hover:scale-[1.03]" />
                      <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F1F1B] shadow-sm">
                        {item.badge}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6">
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52605B]">
                        {item.shortTag}
                      </p>

                      <h3 className="mt-1.5 text-[21px] sm:text-[23px] font-extrabold tracking-[-0.03em] text-[#0F1F1B]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#52605B]">
                        {item.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#0F1F1B]/[0.08] pt-4">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-[12.5px] font-medium text-[#0F1F1B]/85"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E86A33]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {item.stack.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[#F3F0E8] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#0F1F1B]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectService(item)}
                          className="ml-auto inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#E86A33] transition-colors hover:text-[#B84C1C] cursor-pointer"
                        >
                          <span>Enquire</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </motion.article>

                  {/* Opposite subtle editorial anchor */}
                  <div
                    className={`hidden lg:flex flex-col ${
                      isLeft
                        ? 'lg:col-span-4 lg:col-start-9 items-start pl-4'
                        : 'lg:col-span-4 lg:col-start-1 items-end pr-4 text-right'
                    }`}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#98ABA5]/60">
                      Division {item.number}
                    </span>
                    <span className="mt-1 text-[26px] font-extrabold tracking-[-0.035em] text-white/14 leading-tight">
                      {item.title}
                    </span>
                    <span className="mt-1.5 text-[12px] text-[#98ABA5]/55">
                      {item.deliveryNote}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
