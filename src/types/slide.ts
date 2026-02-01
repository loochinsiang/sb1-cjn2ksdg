export interface Slide {
  id: number;
  imageUrl: string;
  alt: string;
  isEndScreen?: boolean;
}

export type ViewMode = 'default' | 'fit' | 'stretch' | 'fill';
export type AnimationMode = 'default' | 'instant';
