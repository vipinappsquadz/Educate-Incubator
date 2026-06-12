// services/mediaPicker.ts
import ImagePicker from 'react-native-image-crop-picker';
import { Platform } from 'react-native';
import { MediaType } from '../hooks/useMediaPicker';

export const pickImages = async (maxCount: number = 10) => {
  try {
    const images = await ImagePicker.openPicker({
      multiple: true,
      mediaType: 'photo',
      maxFiles: maxCount,
      width: 800,
      height: 800,
      cropping: true,
      includeExif: true,
    });
    return images;
  } catch (error) {
    throw error;
  }
};

export const pickVideos = async () => {
  try {
    const video = await ImagePicker.openPicker({
      mediaType: 'video',
      cropping: false,
    });
    return video;
  } catch (error) {
    throw error;
  }
};

export const pickMedia = async (mediaType: MediaType = 'mixed', maxCount: number = 10) => {
  try {
    let mediaTypeConfig: any = 'any';
    
    if (mediaType === 'photo') {
      mediaTypeConfig = 'photo';
    } else if (mediaType === 'video') {
      mediaTypeConfig = 'video';
    } else {
      mediaTypeConfig = 'any';
    }
    
    const media = await ImagePicker.openPicker({
      multiple: mediaType === 'mixed' ? true : false,
      mediaType: mediaTypeConfig,
      maxFiles: maxCount,
      cropping: mediaType === 'photo',
      includeExif: true,
    });
    
    // Ensure we always return an array
    return Array.isArray(media) ? media : [media];
  } catch (error) {
    throw error;
  }
};