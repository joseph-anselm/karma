
import React from 'react';
import { Sparkles, Briefcase, PartyPopper, Package, Star, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Service, Review, GalleryItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'luxury',
    title: 'Luxury Event Management',
    description: 'Bespoke high-end event planning for the most discerning clients in Dubai.',
    longDescription: 'From private gala dinners to exclusive yacht parties, we handle every detail with surgical precision and creative flair. Our luxury event management service is designed for those who demand the extraordinary.',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
    category: 'Luxury'
  },
  {
    id: 'nightlife',
    title: 'Nightlife & Party Planning',
    description: 'Vibrant, high-energy nightlife experiences that set the trend.',
    longDescription: 'Karma Events is synonymous with Dubai’s elite nightlife. We collaborate with the city’s top venues to create immersive clubbing experiences, international DJ events, and high-energy private parties.',
    icon: 'PartyPopper',
    image: 'https://images.unsplash.com/photo-1514525253361-bee213600963?auto=format&fit=crop&q=80&w=1200',
    category: 'Nightlife'
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    description: 'Professional and sophisticated corporate gatherings that reflect your brand excellence.',
    longDescription: 'Impress your stakeholders and motivate your team with seamless corporate events. We specialize in product launches, executive retreats, and large-scale conferences across the UAE.',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    category: 'Corporate'
  },
  {
    id: 'custom',
    title: 'Custom Packages',
    description: 'Tailor-made solutions designed specifically for your unique vision.',
    longDescription: 'Every vision is different. We offer flexible, custom-built event packages that range from simple coordination to full-scale immersive production, tailored to your budget and goals.',
    icon: 'Package',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200',
    category: 'Custom'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Elena Petrova',
    rating: 5,
    comment: 'Karma Events organized our 10th anniversary gala at the Burj Al Arab. Every single detail was perfect. The gold accents and floral arrangements were breathtaking.',
    date: '2 months ago',
    avatar: 'https://picsum.photos/seed/elena/100/100'
  },
  {
    id: '2',
    author: 'David Chen',
    rating: 5,
    comment: 'Best nightlife planners in Dubai! They handled our private villa party and brought in top-tier entertainment. Highly recommended for premium vibes.',
    date: '1 month ago',
    avatar: 'https://picsum.photos/seed/david/100/100'
  },
  {
    id: '3',
    author: 'Sarah Al Maktoum',
    rating: 4,
    comment: 'Exceptional service for our corporate retreat. Professional, punctual, and very creative with the thematic elements.',
    date: '3 weeks ago',
    avatar: 'https://picsum.photos/seed/sarah/100/100'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1', title: 'Grand Opening - Downtown', category: 'Luxury', imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800' },
  { id: 'g2', title: 'Midnight Pulse Nightclub', category: 'Nightlife', imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800' },
  { id: 'g3', title: 'Tech Summit 2024', category: 'Corporate', imageUrl: 'https://images.unsplash.com/photo-1540575861501-7ad05823c9f5?auto=format&fit=crop&q=80&w=800' },
  { id: 'g4', title: 'Private Yacht Soirée', category: 'Luxury', imageUrl: 'https://images.unsplash.com/photo-1567627232982-b375b4701ca1?auto=format&fit=crop&q=80&w=800' },
  { id: 'g5', title: 'Neon Nights Festival', category: 'Nightlife', imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800' },
  { id: 'g6', title: 'Executive Awards Dinner', category: 'Corporate', imageUrl: 'https://images.unsplash.com/photo-1472653425545-edadd39fd023?auto=format&fit=crop&q=80&w=800' },
];

export const CONTACT_INFO = {
  phone: '+971 54 445 1122',
  email: 'info@karmaevents.ae',
  address: '104 Dusseldorf Business Point, Dubai, UAE',
  hours: 'Open 24 hours',
  whatsapp: 'https://wa.me/971544451122'
};

export const NavItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Contact', path: '/contact' },
];
