 export interface User {
  name: string;
  avatar: string;
  location: string;
  time: string;
}

 export interface PostItem {
  id: string;
  user: User;
  description: string;
  badges: string[];
  image: string;
  likes: number;
  comments: number;
  reposts: number;
}

export interface PostCardProps {
  item: PostItem;
  showConnectButton?: boolean;
}


export interface Startup {
  id: string;
  image: string;
  name: string;
  company: string;
  title: string;
}

 export interface StartupCardProps {
  item: Startup;
}

export interface StartupSectionProps {
  startups: Startup[];
}


export interface PostFeedItem {
  type: 'post';
  data: PostItem;
}

export interface StartupFeedItem {
  type: 'startup';
}

export type FeedItem = PostFeedItem | StartupFeedItem;