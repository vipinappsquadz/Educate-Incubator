// media.types.ts

export type MediaType = 'image' | 'video';

export interface MediaItem {
  id: string;
  path: string;
  mime: string;
  size?: number;
  width?: number;
  height?: number;
  duration?: number;
  type: MediaType;
}