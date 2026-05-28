export interface PhotoFilters {
  brightness: number; // 0 to 200
  contrast: number; // 0 to 200
  saturation: number; // 0 to 200
  exposure: number; // -100 to 100
  highlights: number; // -100 to 100
  shadows: number; // -100 to 100
  vignette: number; // 0 to 100
  sharpness: number; // 0 to 100
  blur: number; // 0 to 50
  noise: number; // 0 to 100
  temperature: number; // -100 to 100
  filterName: string; // 'none' | 'sepia' | 'grayscale' | 'vintage' | 'noir' | 'hdr' | 'cyberpunk' | 'cinematic'
}

export interface VideoFilters {
  brightness: number;
  contrast: number;
  saturation: number;
  playbackRate: number; // 0.25 to 2.0
  aspectRatio: 'original' | '16:9' | '9:16' | '1:1';
  filterName: string;
  grainEnabled: boolean;
  letterboxEnabled: boolean;
  audioVolume: number; // 0 to 1
}

export interface AISuggestions {
  brightness: number;
  contrast: number;
  saturation: number;
  temperature: number;
  exposure: number;
  sharpness: number;
  reasoning: string;
  aestheticScore: number;
  detectedObjects: string[];
  recommendedStyle: string;
}

export interface SampleMedia {
  id: string;
  type: 'photo' | 'video';
  title: string;
  url: string;
  thumbnailUrl: string;
  author: string;
  resolution: string;
  fileSize: string;
}
