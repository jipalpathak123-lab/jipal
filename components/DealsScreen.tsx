
import React from 'react';
import { Screen } from '../types';

interface DealsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const DealsScreen: React.FC<DealsScreenProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col p-6 font-jakarta pb-32">
      <header className="flex justify-between items-center mb-8">
        <button onClick={() => onNavigate(Screen.SHOP)} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white">
          <span className="material-icons">close</span>
        </button>
        <div className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-glow-green animate-pulse"></span>
          <span className="text-xs font-bold tracking-tight uppercase text-white">Limited Time</span>
        </div>
        <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white">
          <span className="material-icons">share</span>
        </button>
      </header>

      <div className="relative w-full aspect-[3/4] bg-glow-green rounded-3xl p-8 flex flex-col shadow-[0_0_50px_rgba(6,249,6,0.3)] group">
        <div className="flex justify-between items-start mb-6">
          <div className="w-16 h-16 bg-zinc-950 rounded-full flex items-center justify-center shadow-lg">
            <span className="material-icons text-glow-green text-4xl">savings</span>
          </div>
          <div className="bg-zinc-950 px-4 py-1.5 rounded-full">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-glow-green">Flash Deal</p>
          </div>
        </div>

        <h1 className="text-4xl font-black text-zinc-950 leading-none tracking-tighter uppercase italic mb-8">
          THE CLOSET<br/>CLEAR-OUT
        </h1>

        <div className="flex-1 space-y-4">
          <p className="text-zinc-950 font-extrabold text-2xl leading-tight">
            Book <span className="bg-zinc-950 text-glow-green px-2 py-0.5 rounded-lg inline-block -rotate-2">3 Pickup Slots</span>
          </p>
          <p className="text-zinc-950 font-black text-5xl leading-none">
            Get the 4th <br/>
            <span className="text-white drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">FREE!</span>
          </p>
        </div>

        <div className="mt-8 self-start">
          <div className="bg-zinc-950 text-white px-5 py-3 rounded-2xl flex items-center gap-3">
            <span className="text-xl font-black text-glow-green">₹50</span>
            <div className="h-6 w-px bg-white/20"></div>
            <span className="text-[10px] leading-tight font-bold uppercase opacity-80">Flat rate<br/>per slot</span>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-zinc-950/10 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-zinc-950 flex items-center justify-center">
            <span className="material-icons text-glow-green text-sm">trending_up</span>
          </div>
          <p className="text-zinc-950 font-bold text-sm">
            Earn <span className="bg-zinc-950 text-white px-1.5 rounded">5% extra</span> commission this weekend!
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-4">
        <button 
          onClick={() => onNavigate(Screen.SELL)}
          className="w-full bg-glow-green py-5 rounded-full text-black font-black text-lg shadow-[0_10px_30px_rgba(147,242,13,0.3)] active:scale-95 transition-transform flex items-center justify-center gap-3"
        >
          BOOK SLOTS NOW
          <span className="material-icons">arrow_forward</span>
        </button>
        <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Swipe up to see more deals</p>
      </div>
    </div>
  );
};

export default DealsScreen;
