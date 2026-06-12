// useMediaPicker.ts
import { Image, Video } from 'react-native-image-crop-picker';
import { useState } from 'react';
import { pickImages, pickVideos, pickMedia } from '../services/mediaPicker';

export type MediaType = 'photo' | 'video' | 'mixed';
export interface MediaItem {
  id: string;
  path: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  duration?: number; // Make it optional
  type: 'image' | 'video';
  filename?: string;
}

export const useMediaPicker = () => {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Pick only images
  const selectImages = async (maxCount: number = 10) => {
    try {
      setLoading(true);
      const result = await pickImages(maxCount);
      const formattedResult: MediaItem[] = result.map(item => ({
        id: `${Date.now()}_${Math.random()}`,
        path: item.path,
        mime: item.mime || 'image/jpeg',
        width: item.width,
        height: item.height,
        size: item.size,
        type: 'image',
        filename: item.filename,
        // No duration for images
      }));
      setMedia(prev => [...prev, ...formattedResult]);
      return formattedResult;
    } catch (error) {
      console.log('Error picking images:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Pick only videos
  const selectVideos = async () => {
    try {
      setLoading(true);
      const result = await pickVideos();
      const formattedResult: MediaItem[] = [{
        id: `${Date.now()}_${Math.random()}`,
        path: result.path,
        mime: result.mime || 'video/mp4',
        width: result.width,
        height: result.height,
        size: result.size,
        duration: result.duration || undefined, // Convert null to undefined
        type: 'video',
        filename: result.filename,
      }];
      setMedia(prev => [...prev, ...formattedResult]);
      return formattedResult;
    } catch (error) {
      console.log('Error picking videos:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Pick both images and videos
  const selectMedia = async (mediaType: MediaType = 'mixed', maxCount: number = 10) => {
    try {
      setLoading(true);
      const result = await pickMedia(mediaType, maxCount);
      const formattedResult: MediaItem[] = result.map(item => ({
        id: `${Date.now()}_${Math.random()}`,
        path: item.path,
        mime: item.mime || (item.type === 'video' ? 'video/mp4' : 'image/jpeg'),
        width: item.width,
        height: item.height,
        size: item.size,
        duration: item.duration ? item.duration : undefined, // Convert null to undefined
        type: item.type as 'image' | 'video',
        filename: item.filename,
      }));
      setMedia(prev => [...prev, ...formattedResult]);
      return formattedResult;
    } catch (error) {
      console.log('Error picking media:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const clearMedia = () => {
    setMedia([]);
  };

  const removeMedia = (index: number) => {
    setMedia(prev => prev.filter((_, i) => i !== index));
  };

  return {
    media,
    loading,
    selectImages,
    selectVideos,
    selectMedia,
    clearMedia,
    removeMedia,
  };
};