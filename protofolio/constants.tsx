
import { Category, Project } from './types';

export const PERSONAL_INFO = {
  name: "Ibrahim kolaghci",
  age: 20,
  experience: "more than one year",
  bio: "Passionate about transforming raw footage into cinematic stories. Specializing in high-end real estate visuals, dynamic motion graphics, and high-conversion advertising videos. My goal is to elevate your brand through meticulous editing and creative storytelling.",
  features: [
    "Cinematic Color Grading",
    "Sound Design & Mixing",
    "Dynamic Text Animations",
    "Fast Turnaround Times",
    "High-Resolution Export (4K)"
  ],
  contacts: {
    telegram: "https://t.me/Ibrahim362",
    instagram: "https://www.instagram.com/ibrahim.kolaghaci?igsh=MWNybTFmNHcxajI3eA==",
    email: "ibrahim20kolaghci07@gmail.com"
  }
};

export const PROJECTS: Project[] = [
  // Real Estate
  {
    id: 're-1',
    title: 'Modern Estate Showcase',
    category: Category.REAL_ESTATE,
    description: '',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1EJ2zsEUGB1E0TBGQ4MfQRJzNeu3fE0vu/view?usp=sharing'
  },
  {
    id: 're-2',
    title: 'Luxury Interior Tour',
    category: Category.REAL_ESTATE,
    description: '',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1R4UgM43uDJE9YVfy4CVOTY4IfMs72mNm/view?usp=sharing'
  },
  // Motion Graphics
  {
    id: 'mg-1',
    title: 'Dynamic Shape Animation',
    category: Category.MOTION_GRAPHICS,
    description: '',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1MMiU2ukX7VmHcvoidwyVk5GvIEax26jm/view?usp=sharing'
  },
  {
    id: 'mg-2',
    title: 'Kinetic UI Concepts',
    category: Category.MOTION_GRAPHICS,
    description: '',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1QmEyfoGYaGaTJdlUNl87PQEO_V4meFQ_/view?usp=sharing'
  },
  {
    id: 'mg-3',
    title: 'Visual Identity Motion',
    category: Category.MOTION_GRAPHICS,
    description: '',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1GVIgaHwMyW67f2ntuh3lezh2SyJP6lvq/view?usp=sharing'
  },
  // Advertising
  {
    id: 'ad-1',
    title: 'Premium Product Reveal',
    category: Category.ADVERTISING,
    description: '',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1C4O6rvSVhC9I_W-w9bMjFm_nAmc4C0yx/view?usp=sharing'
  },
  {
    id: 'ad-2',
    title: 'Lifestyle Brand Promo',
    category: Category.ADVERTISING,
    description: '',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1BDwnk7gNP6H3ZNUubdH1SkDUHccwdbFQ/view?usp=sharing'
  },
  {
    id: 'ad-3',
    title: 'Tech Innovation Spot',
    category: Category.ADVERTISING,
    description: '',
    thumbnail: '',
    videoUrl: 'https://drive.google.com/file/d/1ffy5TKZalH6KaQMbbpSb8XqzQ2pHFqBR/view?usp=sharing'
  }
];
