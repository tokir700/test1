
import { AppMetadata, SiteConfig } from './types';

export const CONFIG: SiteConfig = {
  // Update this to your R2 custom domain
  downloadDomain: 'https://dl.apkflow.com', 
  siteName: 'APKFlow'
};

export const SAMPLE_APPS: AppMetadata[] = [
  {
    id: 'spotify-mod',
    name: 'Spotify: Music and Podcasts',
    version: '8.9.18.520',
    size: '82 MB',
    developer: 'Spotify AB',
    category: 'Entertainment',
    rating: 4.8,
    downloads: '500M+',
    description: 'Listen to your favorite songs and podcasts for free. With the Spotify app, you can enjoy millions of tracks and episodes.',
    modFeatures: ['Ad-Free', 'Unlimited Skips', 'High Audio Quality'],
    iconUrl: 'https://picsum.photos/id/10/200/200',
    screenshots: ['https://picsum.photos/id/20/800/450', 'https://picsum.photos/id/21/800/450'],
    lastUpdated: '2024-05-20',
    packageName: 'com.spotify.music',
    r2Path: '/apps/spotify/spotify-v8.9.apk'
  },
  {
    id: 'whatsapp-plus',
    name: 'WhatsApp Plus',
    version: '17.70',
    size: '56 MB',
    developer: 'HeyMods',
    category: 'Social',
    rating: 4.6,
    downloads: '100M+',
    description: 'A powerful modification for WhatsApp with extra privacy features and customization options.',
    modFeatures: ['Anti-Ban', 'Hide Online Status', 'Custom Themes'],
    iconUrl: 'https://picsum.photos/id/30/200/200',
    screenshots: ['https://picsum.photos/id/31/800/450', 'https://picsum.photos/id/32/800/450'],
    lastUpdated: '2024-05-18',
    packageName: 'com.whatsapp.plus',
    r2Path: '/apps/whatsapp-plus/whatsapp-plus-v17.apk'
  },
  {
    id: 'subway-surfers-mod',
    name: 'Subway Surfers',
    version: '3.29.0',
    size: '145 MB',
    developer: 'SYBO Games',
    category: 'Games',
    rating: 4.5,
    downloads: '1B+',
    description: 'DASH as fast as you can! DODGE the oncoming trains! Help Jake, Tricky & Fresh escape from the grumpy Inspector and his dog.',
    modFeatures: ['Unlimited Coins', 'Unlimited Keys', 'All Characters Unlocked'],
    iconUrl: 'https://picsum.photos/id/40/200/200',
    screenshots: ['https://picsum.photos/id/41/800/450', 'https://picsum.photos/id/42/800/450'],
    lastUpdated: '2024-05-15',
    packageName: 'com.kiloo.subwaysurf',
    r2Path: '/games/subway-surfers/subway-surfers-v3.29.apk'
  },
  {
    id: 'canva-pro',
    name: 'Canva: Design, Photo & Video',
    version: '2.260.0',
    size: '45 MB',
    developer: 'Canva',
    category: 'Photography',
    rating: 4.7,
    downloads: '100M+',
    description: 'Canva makes design and video editing amazingly simple and fun. Create stunning social media posts, presentations, and more.',
    modFeatures: ['Premium Unlocked', 'Premium Templates', 'No Watermark'],
    iconUrl: 'https://picsum.photos/id/50/200/200',
    screenshots: ['https://picsum.photos/id/51/800/450', 'https://picsum.photos/id/52/800/450'],
    lastUpdated: '2024-05-22',
    packageName: 'com.canva.editor',
    r2Path: '/apps/canva/canva-v2.260.apk'
  }
];

export const CATEGORIES: { name: string; icon: string }[] = [
  { name: 'Games', icon: '🎮' },
  { name: 'Social', icon: '💬' },
  { name: 'Tools', icon: '🛠️' },
  { name: 'Entertainment', icon: '🎬' },
  { name: 'Photography', icon: '📷' },
  { name: 'Productivity', icon: '📊' }
];
