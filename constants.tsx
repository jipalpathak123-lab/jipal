
import { Product, RentalItem } from './types';

export const SHOP_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Bandhani Crop Top',
    price: 499,
    originalPrice: 1299,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbgXpp8QWGpffnQ6vD4TtCEH0aDme6aL9zMwZHKZjwM-2UyUmHaR3gWBu44nBUbkIsAfs9sgW2znlLu6Cz8289fkyR0CCSGSIZ1LPktyV8ExV65-cgpKP3KXjrEGnckmPVGLPw9bs5jLmER_3AWd0qixjlB8pO2_VfcvcS9IeuvnyOWgitKB5MbUJbcY3HJ2uZtNzKJWbAb6LPbM5Za2_KfSg4mWq_km2Z4WICVL_w69jVcwr4lR8zo5vM09s0n6m-lDGtk2a-dWg',
    points: 50,
    tag: 'Indie-Fusion'
  },
  {
    id: '2',
    name: 'Hand-painted Denim',
    price: 1299,
    originalPrice: 3499,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpCYnRPSu1YqxMGy6EP1yexeyzBS6u31QAIHC2NjH2SKv0iMOcsrb-S_gsNLNKGaSw4RDPMQ1nrYIrFxBqif8VJI6YHyRTX0RLRNm7AZjlaJWgVshfmXoCbZx9NQdMtOhX30wBC6hv5UuBQ-meP2e1TXggjbnpMlpWvC9lmFJcbcghLM8HofreMhnfl19Gw3ngtNx-B84VVmIBfL8AX2FfODkTJeRnh0vJtTRkNZZnt-7Bm2d6L3HUBkoWjq76EJEvWA145LbQI3c',
    points: 120,
    tag: 'Y2K Desi'
  },
  {
    id: '3',
    name: 'Vintage Silver Jhumkas',
    price: 199,
    originalPrice: 899,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYbP-SGrpFw7TK1UxfhQtIfkJcXoZxM9fqUB6COITAsLZJkMoCSYJxJZ9HF3tNZYz7rT2oqZr3cJp71ugBDkFNLhDkdVDxeAmIrXdPBKrEsLzCR88yvZUTmX4Ndk-8fm7qtGY7pNRl57CpdHXyoGUj0pjQ95BOncDY96dsIPjHPxXYHd9SX-I9MbNwlxPGO5BBaDb0hmt-VITgN4Se9_oIBcdlYPc3jpC4GA9T21BtPb0TbHV_K96nsjZdS8DTTv25Tkf0rzPX2M8',
    points: 30,
    tag: 'Accessories'
  },
  {
    id: '4',
    name: 'Retro Floral Kurta',
    price: 349,
    originalPrice: 999,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn8MxxbMFmVCFg_xJD4h1v8mapNeQ5yhL9ANTjkiem5NXBFBUCKWBMw3RGKOy2i93SlimJpxNKhVRive1ORDryWUNDthEymZRPj0_q7cAqNtEMV-X0Cb9LbnqUTRvOnOavjrHwRWnrG4ecNf7q2o6N88YEgBJTTFTWdYRz18XOwfnwz1kxmTuXUkLKmZNl_aYUUE637MC1e7lb9rdC-pOviERlPhaAMJ3TK0tnYG4bnHTgtJdpiGvK2Sd5vHaBYiVDAXTImq9GGkE',
    points: 75,
    tag: 'Bollywood Retro'
  }
];

// Added FOR_YOU_PRODUCTS and RENTAL_ITEMS for ForYouScreen
export const FOR_YOU_PRODUCTS: Product[] = [
  {
    id: 'f1',
    name: 'Oversized Handloom Blazer',
    price: 1850,
    originalPrice: 4500,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop',
    sustainabilityNote: 'Low water impact',
    size: 'XL',
    tag: 'Boho-Fusion'
  },
  {
    id: 'f2',
    name: 'Ethically Sourced Silk Scarf',
    price: 650,
    originalPrice: 1200,
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=400&auto=format&fit=crop',
    sustainabilityNote: 'Upcycled fabric',
    size: 'OS',
    tag: 'Accessories'
  },
  {
    id: 'f3',
    name: 'Patchwork Denim Skirt',
    price: 999,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=400&auto=format&fit=crop',
    sustainabilityNote: '100% Recycled',
    size: 'M',
    tag: 'Y2K Desi'
  },
  {
    id: 'f4',
    name: 'Organic Cotton Block Print Tee',
    price: 450,
    originalPrice: 899,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&auto=format&fit=crop',
    sustainabilityNote: 'Eco-dyed',
    size: 'L',
    tag: 'Indie-Fusion'
  }
];

export const RENTAL_ITEMS: RentalItem[] = [
  {
    id: 'r1',
    name: 'Designer Bridal Lehenga',
    dailyRate: 2500,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 'r2',
    name: 'Velvet Sherwani',
    dailyRate: 1800,
    image: 'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 'r3',
    name: 'Vintage Banarasi Saree',
    dailyRate: 1200,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=400&auto=format&fit=crop'
  }
];
