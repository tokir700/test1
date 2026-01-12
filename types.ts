
export type Category = 'Games' | 'Social' | 'Tools' | 'Entertainment' | 'Photography' | 'Productivity';

export interface AppMetadata {
  id: string;
  name: string;
  version: string;
  size: string;
  developer: string;
  category: Category;
  rating: number;
  downloads: string;
  description: string;
  modFeatures?: string[];
  iconUrl: string;
  screenshots: string[];
  lastUpdated: string;
  packageName: string;
  r2Path: string; // The path relative to the dl.mysite.com domain
}

export interface SiteConfig {
  downloadDomain: string;
  siteName: string;
}
