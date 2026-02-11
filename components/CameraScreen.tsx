
import React from 'react';
import { Screen } from '../types';

interface CameraScreenProps {
  onNavigate: (screen: Screen) => void;
}

const CameraScreen: React.FC<CameraScreenProps> = ({ onNavigate }) => {
  return (
    <div className="h-screen bg-zinc-950 relative overflow-hidden flex flex-col font-space">
      <header className="absolute top-0 left-0 right-0 z-30 p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        <button 
          onClick={() => onNavigate(Screen.SELL)}
          className="w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full"
        >
          <span className="material-icons text-white">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-[0.2em] text-glow-green font-bold">Step 01 of 02</span>
          <h1 className="text-sm font-semibold text-white">The Glow Up</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full text-white">
          <span className="material-icons">help_outline</span>
        </button>
      </header>

      <div className="relative h-[60%] w-full flex items-center justify-center">
        <img 
          className="absolute inset-0 w-full h-full object-cover opacity-60" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhb0deD3cdRd2IyipLavLLQFev-jUM3_pDGjHrm4xsHl9Y3G1_bWBfL-ETnnA374SKeKMihNTmCVei-OeXoxOuzVoBD9S3FPJAhcXWjGWe3QL-q8EkKghlpqPkJNbKoc6ehbfGfoAcFk4bfAxHKw30Y_NpcTB-4jDqrxl1vEwEViV5bpMbGSM1drXjEJyLZvDzyhBqtXXvQK0-0yz7jnG5lppSGXRhcMpUzfFhkO42K9AjetktYDf-o7X0mG2-0gGAm2lTDYtYynE" 
          alt="Product backdrop" 
        />
        
        {/* Detection Guide */}
        <div className="relative w-64 h-80 border-2 border-dashed border-glow-green/40 rounded-xl">
          <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-glow-green rounded-tl-lg"></div>
          <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-glow-green rounded-tr-lg"></div>
          <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-glow-green rounded-bl-lg"></div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-glow-green rounded-br-lg"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-glow-green rounded-full shadow-[0_0_10px_#06f906]"></div>
          </div>
        </div>

        <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-glow-green/20 backdrop-blur-md border border-glow-green/30 px-4 py-2 rounded-full flex items-center space-x-2">
          <span className="material-icons text-glow-green text-sm">wb_sunny</span>
          <span className="text-xs font-bold text-glow-green uppercase tracking-wider">Best Lighting Detected</span>
        </div>

        <div className="absolute bottom-10 left-0 right-0 px-8 flex items-center justify-between">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full overflow-hidden border border-white/20">
            <img 
              className="w-full h-full object-cover opacity-60" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHT28N9TxR7xlHnmWHwRVTyYzaROWD4bPgtILfIttiA5lBNwKTebnvwxjWplKIck6eeeoiuvthy5XqQ_4z8uphPX-TGf-XQqYScgRkzXxtj4v7vKoRIMsiIwGYAwzWY-0sd1RsiYvLNaVnVyKOEoIfiixpZ5f4fDR57AU_kksvbM92iPMMx1laJhbo4AxZUlxVulEtN-howsh29XSi2PSKvbplt3mPvFTckGK48W0RrZRPpoXinTbRMV-9rhfoM0TBDJe3Rnbs3qQ" 
              alt="Thumbnail"
            />
          </div>
          <button 
            onClick={() => onNavigate(Screen.TRACK)}
            className="w-16 h-16 bg-white rounded-full p-1 border-4 border-glow-green/30 flex items-center justify-center active:scale-90 transition-transform"
          >
            <div className="w-full h-full bg-white rounded-full border-2 border-black/10"></div>
          </button>
          <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white">
            <span className="material-icons">flip_camera_ios</span>
          </button>
        </div>
      </div>

      <div className="flex-1 bg-zinc-900 rounded-t-[3rem] p-8 -mt-8 relative z-20 flex flex-col border-t border-glow-green/10">
        <div className="w-12 h-1 bg-zinc-800 rounded-full mx-auto mb-6"></div>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Book Your Vibe Check</h2>
            <p className="text-zinc-400 text-xs">Quick quality check at your doorstep</p>
          </div>
          <div className="bg-glow-green/10 px-3 py-1 rounded-full border border-glow-green/20">
            <span className="text-glow-green font-bold text-sm">₹50</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <button className="relative bg-glow-green/10 border-2 border-glow-green p-4 rounded-xl text-left">
            <div className="flex flex-col">
              <span className="text-glow-green font-bold text-sm">Today</span>
              <span className="text-[10px] text-glow-green/70">2:00 - 5:00 PM</span>
            </div>
            <span className="material-icons absolute top-3 right-3 text-glow-green text-sm">check_circle</span>
          </button>
          <button className="bg-zinc-800/50 border border-zinc-700 p-4 rounded-xl text-left">
            <div className="flex flex-col">
              <span className="text-zinc-400 font-bold text-sm">Tomorrow</span>
              <span className="text-[10px] text-zinc-500">10:00 - 1:00 PM</span>
            </div>
          </button>
        </div>

        <button 
          onClick={() => onNavigate(Screen.TRACK)}
          className="w-full bg-glow-green py-5 rounded-full text-black font-black uppercase tracking-tighter text-lg shadow-[0_0_25px_rgba(6,249,6,0.4)] flex items-center justify-center gap-3 active:scale-95 transition-transform"
        >
          Confirm Slot
          <span className="material-icons">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default CameraScreen;
