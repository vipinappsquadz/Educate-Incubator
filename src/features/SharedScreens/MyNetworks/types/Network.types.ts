export interface NetworkItem {
  id: string;
  image: string;
  badge: string;
  title: string;
  subtitle: string;
}

export interface NetworkCardProps {
  item: NetworkItem;
}