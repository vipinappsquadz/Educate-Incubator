// mediaPicker.ts

import ImagePicker from 'react-native-image-crop-picker';

export const pickImages = async (
  maxFiles: number = 10,
) => {
  return ImagePicker.openPicker({
    multiple: true,
    mediaType: 'photo',
    maxFiles,
    compressImageQuality: 0.8,
  });
};

export const pickVideos = async () => {
  return ImagePicker.openPicker({
    mediaType: 'video',
  });
};

export const openCamera = async () => {
  return ImagePicker.openCamera({
    mediaType: 'photo',
    cropping: false,
  });
};