import {
  HomeActive,
  HomeInActive,
  NetworkActive,
  NetworkInActive,
  DiscoverActive,
  DiscoverInActive,
  ChatActive,
  ChatInActive,
  UserActive,
  UserInActive,
} from '../../../assets/icons/index';

export const TAB_ICONS = {
  HomeStack: {
    active: HomeActive,
    inactive: HomeInActive,
  },
  NetworkStack: {
    active: NetworkActive,
    inactive: NetworkInActive,
  },
  DiscoverStack: {
    active: DiscoverActive,
    inactive: DiscoverInActive,
  },
  ChatStack: {
    active: ChatActive,
    inactive: ChatInActive,
  },
  AccountStack: {
    active: UserActive,
    inactive: UserInActive,
  },
};