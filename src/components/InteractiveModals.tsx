import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers, MapPin, Phone, X } from 'lucide-react';
import { BRAND_CONTACT, QUICK_SELECT_CHIPS } from '../data/worldBuildingData';
import { CapabilitySpec, ProjectModalContext } from '../types';

/* ============ Capability Detail Modal (3D Showcase) ============ */
interface CapabilityModalProps {
  spec: CapabilitySpec | null;
  onClose: () => void;
  onStartProject: (ctx: ProjectModalContext) => void;
}

export const CapabilityDetailModal: React.FC<CapabilityModalProps> = ({
  spec,
  onClose,
  onStartProject,
}) => {
  return (
    <AnimatePresence>
      {spec && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#060D0B]/76 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={spec.name}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-3xl bg-[#F8F6F1] p-6 sm:p-8 text-[#0F1F1B] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close capability details"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1F1B]/8 text-[#0F1F1B] hover:bg-[#0F1F1B] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E86A33]">
              Capability Specification
            </p>
            <h3 className="mt-2 pr-8 text-[26px] sm:text-[32px] font-extrabold tracking-[-0.035em]">
              {spec.name}
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52605B]">
              {spec.description}
            </p>

            {/* Tech pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {spec.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-[#0F1F1B] px-3 py-1 font-mono text-[11px] font-medium text-white"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Key info cards */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-white p-4 ring-1 ring-[#0F1F1B]/[0.06]">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52605B]">
                  Typical Delivery Window
                </span>
                <span className="mt-1 block font-mono text-[16px] font-bold text-[#0F1F1B]">
                  {spec.timeline}
                </span>
              </div>
              <div className="rounded-xl bg-white p-4 ring-1 ring-[#0F1F1B]/[0.06]">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52605B]">
                  Architecture Pattern
                </span>
                <span className="mt-1 block font-mono text-[14.5px] font-bold text-[#0F1F1B]">
                  {spec.architecture}
                </span>
              </div>
            </div>

            {/* Delivery phases */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#0F1F1B]">
                <Layers className="h-4 w-4 text-[#E86A33]" />
                Execution Roadmap
              </h4>
              <div className="mt-3 space-y-2">
                {spec.deliverables.map((d, idx) => (
                  <div
                    key={d.phase}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 ring-1 ring-[#0F1F1B]/[0.06]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F1F1B] font-mono text-[11px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <div>
                        <span className="block text-[14px] font-bold text-[#0F1F1B]">
                          {d.phase}
                        </span>
                        <span className="block text-[12.5px] text-[#52605B]">{d.detail}</span>
                      </div>
                    </div>
                    <span className="self-start sm:self-center rounded-full bg-[#F3F0E8] px-3 py-1 font-mono text-[11px] font-semibold text-[#0F1F1B] whitespace-nowrap">
                      {d.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex justify-end border-t border-[#0F1F1B]/[0.1] pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartProject({ service: spec.shortName, mode: 'project' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#E86A33] px-6 py-3 text-[13.5px] font-bold text-white hover:bg-[#D45822] transition-colors cursor-pointer"
              >
                <span>Start {spec.shortName} project</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============ Start a Project / Contact Modal ============ */
interface StartProjectModalProps {
  open: boolean;
  context: ProjectModalContext;
  onClose: () => void;
}

export const StartProjectModal: React.FC<StartProjectModalProps> = ({
  open,
  context,
  onClose,
}) => {
  const [selectedService, setSelectedService] = useState('Website Dev');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    if (context.service) setSelectedService(context.service);
    if (context.initialPrompt) setDetails(context.initialPrompt);
  }, [open, context]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#060D0B]/78 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={context.mode === 'contact' ? 'Contact World Building' : 'Start a Project'}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-[660px] overflow-y-auto rounded-3xl bg-[#F8F6F1] p-6 sm:p-8 text-[#0F1F1B] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1F1B]/8 text-[#0F1F1B] hover:bg-[#0F1F1B] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0F1F1B] text-[#E86A33]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-[28px] font-extrabold tracking-[-0.03em]">
                  Inquiry received!
                </h3>
                <p className="mx-auto mt-2 max-w-[430px] text-[14.5px] leading-[1.6] text-[#52605B]">
                  Thank you, <strong className="text-[#0F1F1B]">{name || 'there'}</strong>. Our
                  Ongole engineering &amp; growth team will contact you via{' '}
                  <strong className="text-[#0F1F1B]">{contact}</strong> regarding your{' '}
                  <strong className="text-[#0F1F1B]">{selectedService}</strong> brief.
                </p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-[#0F1F1B] px-7 py-3 text-[14px] font-bold text-white hover:bg-[#E86A33] transition-colors cursor-pointer"
                  >
                    Back to World Building
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E86A33]">
                  {context.mode === 'contact' ? 'Direct Ongole Team' : 'Start a Project'}
                </p>
                <h3 className="mt-1.5 pr-8 text-[26px] sm:text-[31px] font-extrabold tracking-[-0.035em]">
                  {context.mode === 'contact'
                    ? 'Talk to World Building.'
                    : 'Let’s scope your digital build.'}
                </h3>

                {/* Quick service selector chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {QUICK_SELECT_CHIPS.map((chip) => {
                    const active = selectedService === chip;
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setSelectedService(chip)}
                        className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0F1F1B] text-white'
                            : 'bg-white text-[#52605B] ring-1 ring-[#0F1F1B]/10 hover:ring-[#E86A33]/60'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name / company"
                    className="rounded-xl bg-white px-4 py-3 text-[14px] ring-1 ring-[#0F1F1B]/10 focus:outline-none focus:ring-2 focus:ring-[#E86A33]"
                  />
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Phone / WhatsApp or Email"
                    className="rounded-xl bg-white px-4 py-3 text-[14px] ring-1 ring-[#0F1F1B]/10 focus:outline-none focus:ring-2 focus:ring-[#E86A33]"
                  />
                </div>

                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share goals, timeline, or features (e.g., Website, Android app, Custom CRM, SEO campaign)..."
                  className="mt-3.5 w-full rounded-xl bg-white px-4 py-3 text-[14px] ring-1 ring-[#0F1F1B]/10 focus:outline-none focus:ring-2 focus:ring-[#E86A33] resize-none"
                />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#0F1F1B]/[0.08] pt-5">
                  <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#52605B]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#E86A33]" />
                      {BRAND_CONTACT.city}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#E86A33]" />
                      {BRAND_CONTACT.phone}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E86A33] px-7 py-3 text-[14px] font-bold text-white shadow-[0_12px_28px_-10px_rgba(232,106,51,0.85)] hover:bg-[#D45822] cursor-pointer"
                  >
                    <span>Send project brief</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
