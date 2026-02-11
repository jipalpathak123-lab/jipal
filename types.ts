
export enum Screen {
  SHOP = 'shop',
  FOR_YOU = 'for_you',
  SELL = 'sell',
  CAMERA = 'camera',
  TRACK = 'track',
  PROMOS = 'promos',
  DEALS = 'deals'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  points?: number;
  tag?: string;
  sustainabilityNote?: string;
  size?: string;
}

export interface RentalItem {
  id: string;
  name: string;
  dailyRate: number;
  image: string;
}
