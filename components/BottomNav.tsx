
import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const isActive = (screen: Screen) => currentScreen === screen;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t-4 border-black px-6 py-4 flex justify-between items-center z-50">
      <button 
        onClick={() => onNavigate(Screen.SHOP)}
        className={`flex flex-col items-center gap-1 ${isActive(Screen.SHOP) ? 'text-primary' : 'text-black/40'}`}
      >
        <span className="material-icons">storefront</span>
        <span className="text-[10px] font-black uppercase">Shop</span>
      </button>
      
      <button 
        onClick={() => onNavigate(Screen.FOR_YOU)}
        className={`flex flex-col items-center gap-1 ${isActive(Screen.FOR_YOU) ? 'text-primary' : 'text-black/40'}`}
      >
        <span className="material-icons">auto_awesome</span>
        <span className="text-[10px] font-black uppercase">For You</span>
      </button>

      <button 
        onClick={() => onNavigate(Screen.SELL)}
        className="relative -top-8"
      >
        <div className="w-16 h-16 rounded-full bg-accent border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black active:translate-y-1 active:shadow-none transition-all">
          <span className="material-icons text-4xl font-black">add</span>
        </div>
        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase text-black">Sell</span>
      </button>

      <button 
        onClick={() => onNavigate(Screen.DEALS)}
        className={`flex flex-col items-center gap-1 ${isActive(Screen.DEALS) ? 'text-primary' : 'text-black/40'}`}
      >
        <span className="material-icons">flash_on</span>
        <span className="text-[10px] font-black uppercase">Deals</span>
      </button>

      <button 
        onClick={() => onNavigate(Screen.PROMOS)}
        className={`flex flex-col items-center gap-1 ${isActive(Screen.PROMOS) ? 'text-primary' : 'text-black/40'}`}
      >
        <span className="material-icons">person_outline</span>
        <span className="text-[10px] font-black uppercase">Profile</span>
      </button>
    </nav>
  );
};

export default BottomNav;
