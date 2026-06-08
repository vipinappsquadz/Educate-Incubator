// types/onboarding.types.ts
import { SvgProps } from 'react-native-svg';

export interface OnboardingItem {
  id: string;
  image: any;
  title: string;
  description: string;
  icon?: React.FC<SvgProps>;
}

export interface OnboardingSlideProps {
  item: OnboardingItem;
  index: number;
}

export interface PaginationProps {
  currentIndex: number;
  totalSlides: number;
  scrollX: any;
}

export interface NavigationProps {
  navigation: {
    navigate: (screen: string) => void;
  };
}