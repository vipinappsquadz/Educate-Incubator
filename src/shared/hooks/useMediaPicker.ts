// useMediaPicker.ts
import { Image } from 'react-native-image-crop-picker';
import { useState } from 'react';
import { pickImages } from '../services/mediaPicker';

export const useMediaPicker = () => {
  const [media, setMedia] = useState<Image[]>([]);

  const selectImages = async () => {
    try {
      const result = await pickImages(10);

      setMedia(prev => [...prev, ...result]);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    media,
    selectImages,
  };
};
