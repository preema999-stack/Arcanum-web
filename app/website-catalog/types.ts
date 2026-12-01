export type DeviceMode = 'trio' | 'macbook' | 'ipad' | 'iphone';

export type CatalogFilter = 'All' | 'RMS' | 'Websites' | 'Project Management' | 'ERP';

export type RmsSubFilter = 'All' | 'RMS' | 'POS';

export type LightboxView = 'desktop' | 'tablet' | 'mobile';

export interface ProjectLayout {
  label: string;
  imageSrc: string;
}

export interface ClientCaseStudy {
  id: string;
  number: string;
  title: string;
  client: string;
  category: 'RMS' | 'Websites' | 'Project Management' | 'ERP';
  subcategory?: 'RMS' | 'POS' | 'Websites' | 'Project Management' | 'ERP' | 'HRMS';
  year: string;
  tagline: string;
  summary: string;
  imageSrc: string;
  layouts?: ProjectLayout[];
  tabletImageSrc?: string;
  mobileImageSrc?: string;
  videoSrc?: string;
  mockUrl?: string;
  liveUrl?: string;
  deliverables: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  liveStatus: string;
  isCurrentlyBuilding?: boolean;
  architecture: {
    runtime: string;
    database: string;
    security: string;
    scalability: string;
  };
}
