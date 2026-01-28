
export enum Category {
  REAL_ESTATE = 'Real Estate',
  MOTION_GRAPHICS = 'Motion Graphics',
  ADVERTISING = 'Advertising'
}

export interface Project {
  id: string;
  title: string;
  category: Category;
  description: string;
  thumbnail: string;
  videoUrl: string;
}

export interface ContactInfo {
  instagram: string;
  telegram: string;
  email: string;
}
