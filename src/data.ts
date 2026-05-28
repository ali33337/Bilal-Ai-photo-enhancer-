import { SampleMedia } from './types';
// @ts-ignore
import bilalPremiumPortrait from './assets/images/bilal_premium_portrait_1779949222757.png';

export const SAMPLE_MEDIAS: SampleMedia[] = [
  {
    id: 'photo-bilal-premium',
    type: 'photo',
    title: 'Bilal Premium Leafy Portrait',
    url: bilalPremiumPortrait,
    thumbnailUrl: bilalPremiumPortrait,
    author: 'Bilal AI Premium Studio',
    resolution: '1080 × 2400 (Perfect FHD Lockscreen)',
    fileSize: '1.8 MB'
  },
  {
    id: 'photo-mountain',
    type: 'photo',
    title: 'Glacier Peak Pass',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=150&q=80',
    author: 'Daniel J. Schwarz',
    resolution: '4032 × 3024 (Original)',
    fileSize: '3.4 MB'
  },
  {
    id: 'photo-portrait',
    type: 'photo',
    title: 'Aesthetic Portrait',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    author: 'Christopher Campbell',
    resolution: '3600 × 5400 (Original)',
    fileSize: '4.8 MB'
  },
  {
    id: 'photo-cyberpunk',
    type: 'photo',
    title: 'Tokyo Neon Alley',
    url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=150&q=80',
    author: 'Sora Sagano',
    resolution: '4896 × 3264 (Original)',
    fileSize: '6.1 MB'
  },
  {
    id: 'photo-temple',
    type: 'photo',
    title: 'Taj Mahal Fine Details',
    url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=150&q=80',
    author: 'Sylwia Bartyzel',
    resolution: '4500 × 3000 (Original)',
    fileSize: '2.9 MB'
  },
  {
    id: 'video-drone',
    type: 'video',
    title: 'Glacier & Escapes',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1486916856992-e4db22c8df33?auto=format&fit=crop&w=150&q=80',
    author: 'Google Open Videos',
    resolution: '1920 × 1080 (HD)',
    fileSize: '14.2 MB'
  },
  {
    id: 'video-joyride',
    type: 'video',
    title: 'Ocean Coast Drive',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=150&q=80',
    author: 'Google Open Videos',
    resolution: '1920 × 1080 (HD)',
    fileSize: '15.0 MB'
  }
];

export const PRESETS = [
  {
    name: 'Classic No-Filter',
    id: 'none',
    filters: {
      brightness: 100,
      contrast: 100,
      saturation: 100,
      exposure: 0,
      highlights: 0,
      shadows: 0,
      vignette: 0,
      sharpness: 0,
      blur: 0,
      noise: 0,
      temperature: 0,
    }
  },
  {
    name: 'Cinematic Chrome',
    id: 'cinematic',
    filters: {
      brightness: 95,
      contrast: 115,
      saturation: 90,
      exposure: -5,
      highlights: -15,
      shadows: 10,
      vignette: 25,
      sharpness: 35,
      blur: 0,
      noise: 15,
      temperature: -10,
    }
  },
  {
    name: 'Warm Vintage',
    id: 'vintage',
    filters: {
      brightness: 105,
      contrast: 95,
      saturation: 110,
      exposure: 5,
      highlights: 10,
      shadows: -5,
      vignette: 20,
      sharpness: 15,
      blur: 0,
      noise: 30,
      temperature: 25,
    }
  },
  {
    name: 'Cyberpunk Neon',
    id: 'cyberpunk',
    filters: {
      brightness: 100,
      contrast: 125,
      saturation: 140,
      exposure: 10,
      highlights: 5,
      shadows: -15,
      vignette: 15,
      sharpness: 40,
      blur: 0,
      noise: 10,
      temperature: -35, // Cyan & cold vibes
    }
  },
  {
    name: 'Noir Mono',
    id: 'noir',
    filters: {
      brightness: 90,
      contrast: 140,
      saturation: 0,
      exposure: 0,
      highlights: -25,
      shadows: 20,
      vignette: 40,
      sharpness: 50,
      blur: 0,
      noise: 25,
      temperature: 0,
    }
  },
  {
    name: 'Sepia Glow',
    id: 'sepia',
    filters: {
      brightness: 105,
      contrast: 90,
      saturation: 80,
      exposure: 5,
      highlights: 10,
      shadows: 5,
      vignette: 15,
      sharpness: 20,
      blur: 0,
      noise: 20,
      temperature: 30,
    }
  },
  {
    name: 'Sunset Glow',
    id: 'sunset',
    filters: {
      brightness: 100,
      contrast: 110,
      saturation: 125,
      exposure: 5,
      highlights: -5,
      shadows: 10,
      vignette: 10,
      sharpness: 25,
      blur: 0,
      noise: 5,
      temperature: 40,
    }
  },
  {
    name: 'Ultra HDR Prime',
    id: 'hdr',
    filters: {
      brightness: 100,
      contrast: 105,
      saturation: 115,
      exposure: 15,
      highlights: -40, // Recover blown highlights
      shadows: 45, // Boost dark details
      vignette: 5,
      sharpness: 60, // Enhance edge definition
      blur: 0,
      noise: 5,
      temperature: 5,
    }
  }
];
