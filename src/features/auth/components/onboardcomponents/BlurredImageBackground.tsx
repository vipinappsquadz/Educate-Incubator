// components/BlurredImageBackground.tsx
import React from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import {
  Canvas,
  useImage,
  ImageShader,
  vec,
  LinearGradient as SkiaLinearGradient,
} from '@shopify/react-native-skia';
import { BlurMask } from './Blurmask';

const { width, height } = Dimensions.get('window');

interface BlurredImageBackgroundProps {
  image: any;
  index: number;
}

export const BlurredImageBackground: React.FC<BlurredImageBackgroundProps> = ({
  image,
  index,
}) => {
  const skiaImage = useImage(image);

  if (!skiaImage) return null;

  return (
    <Canvas style={StyleSheet.absoluteFill}>
      <BlurMask
        mask={
          <SkiaLinearGradient
            start={vec(0, height * 0.5)}
            end={vec(0, height)}
            colors={['transparent', 'black']}
          />
        }
      >
        <ImageShader
          image={skiaImage}
          x={0}
          y={0}
          width={width}
          height={height}
          fit={index === 2 ? 'contain' : 'cover'}
          tx="clamp"
          ty="clamp"
        />
      </BlurMask>
    </Canvas>
  );
};