export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface VideoAsset {
  src: string;
  poster: string;
  alt: string;
}

export type ServiceMediaKey =
  | 'workflow'
  | 'chatbot'
  | 'crm'
  | 'acquisition'
  | 'dashboards';

export type TeamMediaKey =
  | 'ramon'
  | 'stephanie'
  | 'joonki'
  | 'marcus'
  | 'rebecca'
  | 'elena';

export const LANDING_MEDIA: {
  heroVideo: VideoAsset;
  processVideo: VideoAsset;
  ctaBackdrop: MediaAsset;
  services: Record<ServiceMediaKey, MediaAsset>;
  caseStudyHero: MediaAsset;
  caseStudyFeature: MediaAsset;
  featuredTestimonialBg: MediaAsset;
  careersPhoto: MediaAsset;
  team: Record<TeamMediaKey, MediaAsset>;
  avatars: readonly MediaAsset[];
  insights: readonly [MediaAsset, MediaAsset];
} = {
  heroVideo: {
    src: '/media/landing/hero-motion.mp4',
    poster: '/media/landing/hero-poster.jpg',
    alt: 'Abstract golden particles rising across a deep black field representing automated data flow',
  },
  processVideo: {
    src: '/media/landing/process-reel.mp4',
    poster: '/media/landing/process-poster.jpg',
    alt: 'Automation engineering workspace showing code orchestration and workflow testing',
  },
  ctaBackdrop: {
    src: '/media/landing/cta-backdrop.jpg',
    alt: 'Modern dark executive studio where teams collaborate on operational strategy',
    width: 1600,
    height: 900,
  },
  services: {
    workflow: {
      src: '/media/landing/service-workflow.jpg',
      alt: 'Developer workstation running automated cross-tool workflow integrations',
      width: 1200,
      height: 900,
    },
    chatbot: {
      src: '/media/landing/service-chatbot.jpg',
      alt: 'Close-up precision hardware representing 24/7 AI lead qualification intelligence',
      width: 1200,
      height: 900,
    },
    crm: {
      src: '/media/landing/service-crm.jpg',
      alt: 'Sales leadership team reviewing automated CRM pipeline progression',
      width: 1200,
      height: 900,
    },
    acquisition: {
      src: '/media/landing/service-acquisition.jpg',
      alt: 'Growth specialists optimizing paid acquisition campaigns and adaptive nurture flows',
      width: 1200,
      height: 900,
    },
    dashboards: {
      src: '/media/landing/service-dashboards.jpg',
      alt: 'Executive analytics dashboard displaying live operational and revenue KPIs',
      width: 1200,
      height: 900,
    },
  },
  caseStudyHero: {
    src: '/media/portfolio/ai-invoice-processing-approval.webp',
    alt: 'AI Invoice Processing and Approval workflow architecture preview',
    width: 1200,
    height: 800,
  },
  caseStudyFeature: {
    src: '/media/landing/case-study-feature.jpg',
    alt: 'Operations team reviewing automated enrollment workflows during a Friday sprint demo',
    width: 1200,
    height: 800,
  },
  featuredTestimonialBg: {
    src: '/media/landing/featured-testimonial-bg.jpg',
    alt: 'Productive agency leadership team collaborating in a bright studio',
    width: 1400,
    height: 840,
  },
  careersPhoto: {
    src: '/media/landing/careers-team.jpg',
    alt: 'Raijuu systems engineers and strategists collaborating around a studio table',
    width: 1200,
    height: 800,
  },
  team: {
    ramon: {
      src: '/media/landing/founder-ramon.jpg',
      alt: 'Portrait of Ramon A. Vallejera, Jr., Founder and CEO of Raijuu',
      width: 1600,
      height: 1800,
    },
    stephanie: {
      src: '/media/landing/team-stephanie.jpg',
      alt: 'Portrait of Stephanie A. Anacio, Head of Finance and Operations at Raijuu',
      width: 800,
      height: 960,
    },
    joonki: {
      src: '/media/landing/team-joonki.jpg',
      alt: 'Portrait of Li Joon Ki, Design and Systems Lead at Raijuu',
      width: 800,
      height: 960,
    },
    marcus: {
      src: '/media/landing/team-marcus.jpg',
      alt: 'Portrait of Marcus Vance, Principal Automation Engineer at Raijuu',
      width: 800,
      height: 960,
    },
    rebecca: {
      src: '/media/landing/team-rebecca.jpg',
      alt: 'Portrait of Rebecca Chen, Growth and Acquisition Lead at Raijuu',
      width: 800,
      height: 960,
    },
    elena: {
      src: '/media/landing/team-elena.jpg',
      alt: 'Portrait of Elena Rostova, Client Delivery Lead at Raijuu',
      width: 800,
      height: 960,
    },
  },
  avatars: [
    {
      src: '/media/landing/avatar-1.jpg',
      alt: 'Client portrait — David Lee, Founder at Atodio Studio',
      width: 400,
      height: 400,
    },
    {
      src: '/media/landing/avatar-2.jpg',
      alt: 'Client portrait — Sarah Mitchell, COO at BrightPath SaaS',
      width: 400,
      height: 400,
    },
    {
      src: '/media/landing/avatar-3.jpg',
      alt: 'Client portrait — Michael Tran, CEO at Skyline Realty Group',
      width: 400,
      height: 400,
    },
    {
      src: '/media/landing/avatar-4.jpg',
      alt: 'Client portrait — Laura Martinez, CMO at Elevate Commerce',
      width: 400,
      height: 400,
    },
    {
      src: '/media/landing/avatar-5.jpg',
      alt: 'Client portrait — Alex Johnson, Head of Operations at Finovate',
      width: 400,
      height: 400,
    },
  ] as const,
  insights: [
    {
      src: '/media/landing/insight-1.jpg',
      alt: 'Minimalist workspace setup illustrating autonomous inbound lead qualification systems',
      width: 900,
      height: 1100,
    },
    {
      src: '/media/landing/insight-2.jpg',
      alt: 'Collaborative workflow architecture session mapping multi-tool automation pipelines',
      width: 900,
      height: 1100,
    },
  ] as const,
} as const;
