
import React from 'react';
import { Screen } from '../types';

interface PromosScreenProps {
  onNavigate: (screen: Screen) => void;
}

const PromosScreen: React.FC<PromosScreenProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-desi-pink/5 flex flex-col items-center justify-center p-6 pb-32">
      <div className="relative w-full max-w-sm aspect-[4/5] bg-desi-pink rounded-3xl p-8 shadow-2xl overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 flex items-center justify-between w-full">
          <span className="bg-black/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase text-white tracking-widest border border-white/20">Exclusive Drop</span>
          <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
            <span className="material-icons">close</span>
          </button>
        </div>

        <div className="mt-12 flex flex-col h-full">
          <h1 className="text-5xl font-playful text-white leading-[0.9] tracking-tighter uppercase italic">
            THE<br/>WELCOME<br/>DRIP
          </h1>

          <div className="mt-auto space-y-4">
            <div className="bg-white/20 backdrop-blur-xl p-5 rounded-2xl border border-white/30 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-desi-pink shadow-lg">
                <span className="material-icons">shopping_bag</span>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-white/70">First Thrift</p>
                <h3 className="text-2xl font-black text-white leading-none">₹100 OFF</h3>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-xl p-5 rounded-2xl border border-white/30 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-desi-pink shadow-lg">
                <span className="material-icons">local_shipping</span>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-white/70">Orders &gt; ₹499</p>
                <h3 className="text-2xl font-black text-white leading-none">FREE DELIVERY</h3>
              </div>
            </div>

            <button className="w-full bg-black py-5 rounded-2xl text-white font-black text-lg uppercase tracking-tight flex items-center justify-center gap-2 mt-4 active:scale-95 transition-transform">
              CLAIM NOW
              <span className="material-icons">flash_on</span>
            </button>
          </div>
        </div>

        {/* Abstract "Slay" bubble from image mockup */}
        <div className="absolute top-[45%] -right-6 rotate-12 bg-accent neo-border px-6 py-3 rounded-full shadow-lg">
           <span className="font-playful text-xl text-black">SLAY</span>
        </div>
      </div>
      
      <button onClick={() => onNavigate(Screen.SHOP)} className="mt-8 text-black/40 font-black text-sm uppercase tracking-widest hover:text-black">
        MAYBE LATER
      </button>
    </div>
  );
};

export default PromosScreen;
