import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ServiceTimelineSection } from './components/ServiceTimelineSection';
import { InquiryCTASection } from './components/InquiryCTASection';
import { Footer } from './components/Footer';
import {
  CapabilityDetailModal,
  StartProjectModal,
} from './components/InteractiveModals';
import {
  CapabilityId,
  CapabilitySpec,
  ProjectModalContext,
  ServiceTimelineItem,
} from './types';

export function App() {
  const [activeCapability, setActiveCapability] = useState<CapabilityId>('web-portals');
  const [selectedCapabilitySpec, setSelectedCapabilitySpec] =
    useState<CapabilitySpec | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<ProjectModalContext>({});

  const openProjectModal = (ctx: ProjectModalContext = {}) => {
    setModalContext({ mode: 'project', ...ctx });
    setModalOpen(true);
  };

  const openContactModal = () => {
    setModalContext({ mode: 'contact' });
    setModalOpen(true);
  };

  const scrollToServices = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTimelineService = (item: ServiceTimelineItem) => {
    const mapped =
      item.id === 'srv-marketing'
        ? 'Digital Marketing'
        : item.id === 'srv-seo'
        ? 'SEO'
        : item.id === 'srv-web' || item.id === 'demo-portal'
        ? 'Website Dev'
        : item.id === 'srv-mobile'
        ? 'App Dev'
        : 'Custom Software';
    openProjectModal({
      service: mapped,
      initialPrompt: `Interested in ${item.title} (${item.shortTag})`,
      mode: 'project',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#F8F6F1] text-[#0F1F1B]">
        <Navbar
          onStartProject={() => openProjectModal()}
          onContact={openContactModal}
        />

        <main>
          {/* 1. Sunlit 3D Desk & Studio + Scroll-Driven Laptop Zoom */}
          <HeroSection
            onStartProject={(prompt) => openProjectModal({ initialPrompt: prompt })}
            onExploreServices={scrollToServices}
          />

          {/* 2. Full-Bleed Immersive 3D Enterprise Architecture Showcase */}
          <ShowcaseSection
            activeCapability={activeCapability}
            onSelectCapability={setActiveCapability}
            onViewDetails={(spec) => setSelectedCapabilitySpec(spec)}
          />

          {/* 3. How It Works — 3-Step Card Section (Light Cream) */}
          <HowItWorksSection onStartProject={() => openProjectModal()} />

          {/* 4. Why Choose World Building — Bento Metrics & Marquee */}
          <WhyUsSection />

          {/* 5. Scroll-Driven Winding Road Service Timeline (Deep Dark Green) */}
          <ServiceTimelineSection onSelectService={handleSelectTimelineService} />

          {/* 6. Bottom Inquiry CTA (Light Cream w/ Topographic Contour Lines) */}
          <InquiryCTASection
            onSubmitPrompt={(prompt) => openProjectModal({ initialPrompt: prompt })}
          />
        </main>

        {/* 7. Dark Green Footer */}
        <Footer onStartProject={() => openProjectModal()} />

        {/* Interactive Modals */}
        <CapabilityDetailModal
          spec={selectedCapabilitySpec}
          onClose={() => setSelectedCapabilitySpec(null)}
          onStartProject={openProjectModal}
        />
        <StartProjectModal
          open={modalOpen}
          context={modalContext}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
