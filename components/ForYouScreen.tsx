
import React from 'react';
import { Screen, Product } from '../types';
import { FOR_YOU_PRODUCTS, RENTAL_ITEMS } from '../constants';

interface ForYouScreenProps {
  onNavigate: (screen: Screen) => void;
}

const ForYouScreen: React.FC<ForYouScreenProps> = ({ onNavigate }) => {
  return (
    <div className="px-6 pt-4 pb-32 font-jakarta">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-primary">ReVibe</h1>
        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-icons-round text-xl">notifications</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-icons-round text-xl">shopping_bag</span>
          </button>
        </div>
      </header>

      <div className="bg-primary/5 p-1.5 rounded-full flex gap-1 mb-8">
        <button className="flex-1 py-2 px-4 rounded-full bg-primary text-white text-sm font-bold shadow-lg shadow-primary/30">For You</button>
        <button className="flex-1 py-2 px-4 rounded-full text-slate-500 text-sm font-bold">Trending</button>
        <button className="flex-1 py-2 px-4 rounded-full text-slate-500 text-sm font-bold">New In</button>
      </div>

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <span className="material-icons-round text-sm">auto_awesome</span>
            Current Vibe: Desi Indie ✨
          </div>
        </div>
        <h2 className="text-2xl font-bold leading-tight">Your drip is ready! 🚚🔥</h2>
        <p className="text-slate-500 text-sm mt-1">Personalized based on your 'Boho-Fusion' search history.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-12">
        {FOR_YOU_PRODUCTS.map((product, idx) => (
          <div key={product.id} className={`flex flex-col gap-3 ${idx % 2 !== 0 ? 'mt-8' : ''}`}>
            <div className="relative group aspect-[3/4] rounded-xl overflow-hidden bg-slate-200">
              <img className="w-full h-full object-cover" src={product.image} alt={product.name} />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm flex items-center gap-1">
                <span className="text-primary text-xs material-icons-round">
                  {product.sustainabilityNote?.includes('water') ? 'opacity' : 'eco'}
                </span>
                {product.sustainabilityNote}
              </div>
              <button className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur shadow-lg flex items-center justify-center text-primary">
                <span className="material-icons-round text-sm">favorite_border</span>
              </button>
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight line-clamp-2">{product.name}</h3>
              <div className="flex items-center justify-between mt-1">
                <span className="text-primary font-extrabold text-lg">₹{product.price.toLocaleString()}</span>
                <span className="text-[10px] font-bold text-slate-400">{product.size}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Try before you buy 👗</h3>
          <span className="text-primary text-sm font-bold">View all</span>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
          {RENTAL_ITEMS.map((item) => (
            <div key={item.id} className="min-w-[200px] bg-white rounded-xl p-3 shadow-xl shadow-primary/5 border border-slate-100">
              <div className="aspect-square rounded-lg overflow-hidden mb-3">
                <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
              </div>
              <p className="text-[10px] font-extrabold text-primary mb-1 uppercase tracking-tighter">Rent @ ₹{item.dailyRate}/day</p>
              <h4 className="font-bold text-xs truncate">{item.name}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ForYouScreen;
