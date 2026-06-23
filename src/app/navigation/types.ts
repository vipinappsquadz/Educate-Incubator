import { UserRole } from "../../features/auth/redux/slices/role/roleSlice";

export type RootStackParamList = {
  AuthNavigator: undefined;
  MainTabs: undefined;
};

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
  OtpScreen: { email: string };
  DetailsScreen:undefined;
  SelectRoleScreen:undefined;
  LocationScreen:undefined;
  AddPhotoScreen:undefined;
  AllowFaceId:undefined;
  BusinessDetails: {
  userRole?: UserRole;
  userId?: string;
};
};

export type HomeStackParamList = {
  Home: undefined;
  Details: { id: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  Settings: undefined;
};