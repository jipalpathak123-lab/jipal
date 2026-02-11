
import React from 'react';
import { Screen, Product } from '../types';
import { SHOP_PRODUCTS } from '../constants';

interface ShopScreenProps {
  onNavigate: (screen: Screen) => void;
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="flex flex-col gap-3">
    <div className="relative group aspect-[3/4] rounded-xl overflow-hidden neo-border neo-shadow bg-desi-pink/5">
      <img alt={product.name} className="w-full h-full object-cover" src={product.image} />
      <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white neo-border flex items-center justify-center text-primary neo-shadow-sm active:scale-95">
        <span className="material-icons text-lg font-bold">favorite_border</span>
      </button>
      {product.points && (
        <div className="absolute bottom-3 left-3 px-2 py-1 rounded-lg bg-accent neo-border text-[10px] font-black text-black flex items-center gap-1 uppercase">
          <span className="material-icons text-[12px]">eco</span> +{product.points} Pts
        </div>
      )}
    </div>
    <div className="px-1">
      <p className="text-sm font-extrabold uppercase truncate">{product.name}</p>
      <div className="flex items-baseline gap-2">
        <span className="font-black text-xl text-primary">₹{product.price}</span>
        <span className="text-[10px] line-through font-bold text-black/40">₹{product.originalPrice}</span>
      </div>
      <button className="mt-2 w-full py-2 rounded-lg bg-black text-white text-[10px] font-black uppercase flex items-center justify-center gap-2 neo-border neo-shadow-sm active:translate-y-0.5 active:shadow-none transition-all">
        <span className="material-icons text-sm">shopping_cart</span>
        Add to Bag
      </button>
    </div>
  </div>
);

const ShopScreen: React.FC<ShopScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 sticky top-0 bg-background-light/90 backdrop-blur-md z-40 border-b-2 border-black">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-playful uppercase tracking-tight text-primary">Desi Thrift</h1>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-accent neo-border neo-shadow-sm flex items-center justify-center">
                <span className="material-icons text-xl">notifications</span>
              </button>
              <button className="w-10 h-10 rounded-full bg-desi-teal neo-border neo-shadow-sm flex items-center justify-center">
                <span className="material-icons text-xl text-white">shopping_bag</span>
              </button>
            </div>
          </div>
          
          <div className="relative flex items-center">
            <span className="material-icons absolute left-4 text-black">search</span>
            <input 
              className="w-full pl-12 pr-12 py-3 bg-white neo-border rounded-xl focus:ring-0 text-sm font-bold placeholder-black/50" 
              placeholder="Search kurtas, jewelry..." 
              type="text" 
            />
            <button className="absolute right-2 w-8 h-8 rounded-lg bg-primary neo-border flex items-center justify-center">
              <span className="material-icons text-white text-lg">tune</span>
            </button>
          </div>
          
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            <button className="px-5 py-2 rounded-full bg-black text-white font-bold whitespace-nowrap text-xs uppercase neo-shadow-sm">All</button>
            <button className="px-5 py-2 rounded-full bg-accent text-black font-bold whitespace-nowrap text-xs uppercase neo-border neo-shadow-sm">Indie-Fusion</button>
            <button className="px-5 py-2 rounded-full bg-desi-pink text-white font-bold whitespace-nowrap text-xs uppercase neo-border neo-shadow-sm">Bollywood Retro</button>
            <button className="px-5 py-2 rounded-full bg-white text-black font-bold whitespace-nowrap text-xs uppercase neo-border neo-shadow-sm">Y2K Desi</button>
          </div>
        </div>
      </header>

      <div className="px-6 pb-32 pt-6">
        <div className="mb-8 p-4 rounded-xl bg-desi-teal neo-border neo-shadow text-white flex items-center justify-between">
          <div>
            <h3 className="font-playful text-lg leading-tight">Steals Under ₹499</h3>
            <p className="text-xs font-bold uppercase tracking-wider">Desi drip starts here!</p>
          </div>
          <span className="material-icons text-4xl text-accent">local_fire_department</span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8">
          {SHOP_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopScreen;
