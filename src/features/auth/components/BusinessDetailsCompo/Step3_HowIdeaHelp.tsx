// steps/Step3_HowIdeaHelp.tsx
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import Video from 'react-native-video';
import { StepProps, MediaObject } from '../../types/business.types';
import AuthHeader from '../../../../shared/components/AppHeader/AuthHeader';
import { hp, wp } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import {
  Upload,
  X,
  Image as ImageIcon,
  Video as VideoIcon,
  Music,
} from 'lucide-react-native';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import { Media } from '../../../../assets/icons';
import { useMediaPicker } from '../../../../shared/hooks/useMediaPicker';

const Step3_HowIdeaHelp: React.FC<StepProps> = ({ data, onChange }) => {
  const { media, selectMedia, loading } = useMediaPicker();
  const [uploading, setUploading] = useState(false);
  const [selectedMediaType, setSelectedMediaType] = useState<
    'image' | 'video' | null
  >(null);

  // When media is selected from the picker, update form data
  useEffect(() => {
    if (media && media.length > 0) {
      const selectedMedia = media[0]; // Take the first selected media

      const mediaObject: MediaObject = {
        uri: selectedMedia.path,
        type:
          selectedMedia.mime ||
          (selectedMedia.type === 'video' ? 'video/mp4' : 'image/jpeg'),
        name:
          selectedMedia.filename ||
          `${selectedMedia.type}_${Date.now()}.${
            selectedMedia.type === 'video' ? 'mp4' : 'jpg'
          }`,
        width: selectedMedia.width,
        height: selectedMedia.height,
        size: selectedMedia.size,
        duration: selectedMedia.duration, // Now this is valid
        mediaType: selectedMedia.type, // Now this is valid
      };

      onChange({ ImageorVideo: mediaObject });
      setSelectedMediaType(selectedMedia.type);
      setUploading(false);
    }
  }, [media]);

  const handleUploadPress = async () => {
    try {
      setUploading(true);
      await selectMedia('mixed', 1); // Allow both images and videos, max 1 file
    } catch (error: any) {
      console.log('Media picker error:', error);
      setUploading(false);
      if (error.message !== 'User cancelled image selection') {
        Alert.alert('Error', 'Failed to select media. Please try again.');
      }
    }
  };

  const handleRemoveMedia = () => {
    onChange({ ImageorVideo: null });
    setSelectedMediaType(null);
  };

  // If media is selected, show preview
  if (data.ImageorVideo && data.ImageorVideo.uri) {
    const isVideo =
      data.ImageorVideo.mediaType === 'video' ||
      data.ImageorVideo.type?.startsWith('video/');

    return (
      <ScrollView
        style={globalStyles.container}
        showsVerticalScrollIndicator={false}
      >
        <AuthHeader
          title="Show What You Do"
          subtitle="Upload photos of your business, products, or workspace."
        />

        <View style={styles.previewContainer}>
          {isVideo ? (
            // Video Preview
            <View style={styles.videoPreviewContainer}>
              <Video
                source={{ uri: data.ImageorVideo.uri }}
                style={styles.previewVideo}
                resizeMode="cover"
                paused={true}
                controls={false}
              />
              <View style={styles.videoOverlay}>
                <VideoIcon size={wp(8)} color="#fff" />
              </View>
            </View>
          ) : (
            // Image Preview
            <Image
              source={{ uri: data.ImageorVideo.uri }}
              style={styles.previewImage}
              resizeMode="cover"
            />
          )}

          <View style={styles.previewInfo}>
            <Text style={styles.previewName} numberOfLines={1}>
              {data.ImageorVideo.name}
            </Text>
            <Text style={styles.previewType}>
              {isVideo ? 'Video' : 'Image'} •{' '}
              {data.ImageorVideo.size
                ? (data.ImageorVideo.size / 1024).toFixed(2)
                : '0'}{' '}
              KB
            </Text>
            {isVideo && data.ImageorVideo.duration && (
              <Text style={styles.previewDuration}>
                Duration: {Math.floor(data.ImageorVideo.duration / 1000)}{' '}
                seconds
              </Text>
            )}
          </View>

          <TouchableOpacity
            style={styles.removeButton}
            onPress={handleRemoveMedia}
            activeOpacity={0.7}
          >
            <X size={wp(5)} color="#fff" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.uploadButton, styles.replaceButton]}
          onPress={handleUploadPress}
          activeOpacity={0.7}
          disabled={uploading || loading}
        >
          <Upload
            size={wp(3.5)}
            color={Colors.btnBackground || '#4A90E2'}
            strokeWidth={2}
          />
          <Text style={styles.replaceButtonText}>
            {uploading || loading ? 'Uploading...' : 'Replace Media'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // No media selected - show upload box
  return (
    <View style={globalStyles.container}>
      {/* <AuthHeader
        title="Show What You Do"
        subtitle="Upload photos of your business, products, or workspace."
      /> */}

      <TouchableOpacity
        style={styles.uploadBox}
        onPress={handleUploadPress}
        activeOpacity={0.7}
        disabled={uploading || loading}
      >
        <View style={styles.mediaIconContainer}>
          <Media height={wp(5)} width={wp(5)} />
        </View>

        <Text style={styles.addMediaText}>Add Media</Text>

        <Text style={styles.uploadDescription}>Upload an image or video</Text>

        <View style={styles.uploadButton}>
          <Upload
            size={wp(3.5)}
            color={Colors.btnBackground || '#4A90E2'}
            strokeWidth={2}
          />
          <Text style={styles.uploadButtonText}>
            {uploading || loading ? 'Uploading...' : 'Upload'}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Media Type Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          Supported formats: JPG, PNG, MP4, MOV
        </Text>
      </View>
    </View>
  );
};

export default Step3_HowIdeaHelp;

const styles = StyleSheet.create({
  uploadBox: {
    borderWidth: 1,
    borderColor: Colors.border || '#E5E5E5',
    borderRadius: wp(3),
    paddingVertical: hp(3),
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaIconContainer: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(6),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1.5),
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  addMediaText: {
    fontSize: wp(4),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.title || '#000',
    marginBottom: hp(0.5),
  },
  uploadDescription: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.placeholder || '#999',
    marginBottom: hp(2),
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1.5),
    paddingVertical: hp(1),
    paddingHorizontal: wp(4),
    borderRadius: wp(5),
    backgroundColor: Colors.arrowBack || '#F0F0F0',
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  uploadButtonText: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.btnBackground || '#4A90E2',
  },
  previewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.lightgrey || '#F9F9F9',
    borderRadius: wp(3),
    padding: wp(3),
    marginBottom: hp(2),
    borderWidth: 1,
    borderColor: Colors.border || '#E5E5E5',
  },
  previewImage: {
    width: wp(15),
    height: wp(15),
    borderRadius: wp(2),
    marginRight: wp(3),
  },
  videoPreviewContainer: {
    width: wp(15),
    height: wp(15),
    borderRadius: wp(2),
    marginRight: wp(3),
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  previewVideo: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    width: '100%',
    height: '100%',
  },
  previewInfo: {
    flex: 1,
  },
  previewName: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title || '#000',
    marginBottom: hp(0.3),
  },
  previewType: {
    fontSize: wp(2.8),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.placeholder || '#999',
    marginBottom: hp(0.2),
  },
  previewDuration: {
    fontSize: wp(2.6),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.placeholder || '#999',
  },
  removeButton: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: wp(4),
    padding: wp(1.5),
  },
  replaceButton: {
    alignSelf: 'center',
    marginTop: hp(1),
  },
  replaceButtonText: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.btnBackground || '#4A90E2',
  },
  infoContainer: {
    marginTop: hp(2),
    alignItems: 'center',
  },
  infoText: {
    fontSize: wp(2.8),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.placeholder || '#999',
  },
});
