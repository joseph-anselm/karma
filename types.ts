
export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  category: 'Luxury' | 'Corporate' | 'Nightlife' | 'Custom';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Luxury' | 'Corporate' | 'Nightlife';
  imageUrl: string;
}
