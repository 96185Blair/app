
export enum Category {
  COURSE = 'COURSE',
  EVENT = 'EVENT',
  PRODUCT = 'PRODUCT'
}

export interface BaseItem {
  id: string;
  title: string;
  price: number;
  image: string;
  description: string;
  category: Category;
}

export interface Course extends BaseItem {
  instructor: string;
  duration: string;
  level: string;
  startDate: string;
}

export interface Event extends BaseItem {
  location: string;
  date: string;
  time: string;
}

export interface Product extends BaseItem {
  type: string;
}

export type CartItem = (Course | Event | Product) & { quantity: number };

export type ViewState = 'HOME' | 'COURSES' | 'EVENTS' | 'SHOP' | 'PROFILE_EDIT' | 'EXPERIENCE' | 'DIGITAL_COLLECTIBLES';

export interface DigitalItem {
  id: string;
  type: 'TICKET' | 'FIGURE' | 'BOOK' | 'BADGE';
  title: string;
  image: string;
  subtitle?: string;
  meta?: string;
  status?: string; // e.g. '未使用', '已核销'
}
