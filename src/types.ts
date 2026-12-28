export type CapabilityId = 'web-portals' | 'mobile-apps' | 'custom-software';

export interface CapabilitySpec {
  id: CapabilityId;
  name: string;
  shortName: string;
  stackSummary: string;
  scopeLine: string;
  description: string;
  timeline: string;
  architecture: string;
  techStack: string[];
  deliverables: {
    phase: string;
    detail: string;
    tag: string;
  }[];
  accentSwatch: string;
}

export interface ServiceTimelineItem {
  id: string;
  number: string;
  badge: string;
  milestoneLabel: string;
  title: string;
  shortTag: string;
  description: string;
  highlights: string[];
  stack: string[];
  deliveryNote: string;
  image: string;
  side: 'left' | 'right';
  capabilityLink?: CapabilityId;
}

export interface ProjectModalContext {
  initialPrompt?: string;
  service?: string;
  mode?: 'project' | 'contact';
}
