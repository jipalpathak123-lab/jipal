
import React from 'react';
import { Screen } from '../types';

interface SellScreenProps {
  onNavigate: (screen: Screen) => void;
}

const SellStep: React.FC<{ 
  number: number; 
  title: string; 
  description: string; 
  icon: string;
  isLast?: boolean;
}> = ({ number, title, description, icon, isLast }) => (
  <div className="flex gap-6 relative">
    {!isLast && <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-desi-pink/20"></div>}
    <div className="relative z-10 w-12 h-12 rounded-full bg-desi-pink flex items-center justify-center text-white font-black text-xl flex-shrink-0 shadow-lg shadow-desi-pink/30">
      {number}
    </div>
    <div className="flex-1 pb-12">
      <div className="bg-white p-6 rounded-2xl neo-border neo-shadow-sm mb-2 flex items-start justify-between">
        <div>
          <h4 className="font-bold text-lg mb-2">{title}</h4>
          <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
        </div>
        <span className="material-icons text-desi-pink">{icon}</span>
      </div>
    </div>
  </div>
);

const SellScreen: React.FC<SellScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light p-6 pb-32">
      <header className="flex items-center justify-between mb-8">
        <button onClick={() => onNavigate(Screen.SHOP)} className="w-10 h-10 rounded-full bg-white neo-border flex items-center justify-center">
          <span className="material-icons">chevron_left</span>
        </button>
        <span className="bg-desi-pink text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Seller Hub</span>
        <button className="w-10 h-10 rounded-full bg-white neo-border flex items-center justify-center">
          <span className="material-icons">help_outline</span>
        </button>
      </header>

      <div className="mb-10">
        <h1 className="text-3xl font-playful uppercase text-black">Your Selling</h1>
        <h1 className="text-4xl font-playful uppercase text-desi-pink -mt-2">Journey Map</h1>
        <p className="text-slate-500 font-medium mt-2">Turn clutter into cash in 5 easy steps.</p>
      </div>

      <div className="flex flex-col">
        <SellStep 
          number={1} 
          title="Tap 'Sell'" 
          description="Locate the neon camera icon in your nav bar to start your listing." 
          icon="camera_alt"
        />
        <SellStep 
          number={2} 
          title="Snap & Upload" 
          description="Take 3-5 clear shots. Our AI checks quality in real-time to boost visibility." 
          icon="auto_awesome"
        />
        <SellStep 
          number={3} 
          title="Set Vibe" 
          description="Tag your aesthetic. Is it #Y2K, #Streetwear, or #Coquette?" 
          icon="style"
        />
        <SellStep 
          number={4} 
          title="Book Slot" 
          description="Select a convenient time. Flat ₹50 pickup fee anywhere in the city." 
          icon="event"
        />
        <SellStep 
          number={5} 
          title="Partner Assigned" 
          description="Track your ReVibe Hero in real-time as they come to pick up your fit." 
          icon="local_shipping"
          isLast
        />
      </div>

      <div className="bg-desi-pink/5 p-6 rounded-2xl neo-border mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-desi-pink flex items-center justify-center text-white">
            <span className="material-icons">lightbulb</span>
          </div>
          <h4 className="font-bold text-lg">Quick Tips</h4>
        </div>
        <ul className="space-y-3">
          <li className="flex gap-3 text-sm font-medium">
            <span className="material-icons text-green-500 text-sm mt-0.5">check_circle</span>
            Natural daylight makes colors pop and sells 2x faster.
          </li>
          <li className="flex gap-3 text-sm font-medium">
            <span className="material-icons text-green-500 text-sm mt-0.5">check_circle</span>
            Mention if the fit is "vintage" or "rare" for high vibe score.
          </li>
        </ul>
      </div>

      <button 
        onClick={() => onNavigate(Screen.CAMERA)}
        className="w-full bg-desi-pink py-5 rounded-full text-white font-black text-lg uppercase tracking-tight shadow-xl shadow-desi-pink/30 flex items-center justify-center gap-2 active:scale-95 transition-transform"
      >
        Start Selling Now 🚀
      </button>
    </div>
  );
};

export default SellScreen;
