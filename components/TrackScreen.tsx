
import React, { useState, useEffect } from 'react';
import { Screen } from '../types';

interface TrackScreenProps {
  onNavigate: (screen: Screen) => void;
}

const TrackScreen: React.FC<TrackScreenProps> = ({ onNavigate }) => {
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSuccess(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative h-screen bg-slate-950 text-white font-space overflow-hidden">
      {/* Map Mockup */}
      <div className="absolute inset-0 opacity-40 grayscale">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqyS9-Bd3SMpI8v62xHHKb-Q3fbFEKxhQY18cTAiQAVMALcZ-bMIMRjQjOAC43gIj9-GRWYbrFRTimUd4VTDKlECRwnA1vAyEIt3jxJ4snCauSJCCvIpbklvAwea0q0zrDsAZ1EKurzeBUgyXWasC62sNfYol_CGrBeg0Jx7ozoQCx1B_KkEj1aCJ3A8HXiOfKzLCVhUSnodQwNxJ_wgYSc3RteuB6s_l_29bD33e66np1yd68acOcBM2YTNOmn0dFNws6BlJwkWA" 
          className="w-full h-full object-cover" 
          alt="Map view"
        />
      </div>

      <header className="absolute top-0 left-0 right-0 z-30 p-6 flex items-center justify-between">
        <button onClick={() => onNavigate(Screen.SELL)} className="w-10 h-10 rounded-full bg-slate-900/80 backdrop-blur-md flex items-center justify-center">
          <span className="material-icons">chevron_left</span>
        </button>
        <h1 className="text-lg font-bold">Track Your Pickup</h1>
        <div className="w-10"></div>
      </header>

      {/* Partner Animation Mockup */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="bg-revibe-blue p-3 rounded-full shadow-[0_0_20px_rgba(6,87,249,0.5)] ring-4 ring-revibe-blue/20">
          <span className="material-icons text-white text-3xl">delivery_dining</span>
        </div>
        <div className="mt-2 bg-slate-900 px-3 py-1 rounded-full border border-white/10">
          <p className="text-[10px] font-bold tracking-widest uppercase">Partner</p>
        </div>
      </div>

      {/* Floating Status Card */}
      <div className="absolute bottom-32 left-6 right-6 z-40">
        <div className="bg-slate-900/95 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-revibe-blue text-xs font-bold uppercase tracking-widest">Live Updates</span>
              <h2 className="text-xl font-bold mt-1">Partner is 5 mins away</h2>
            </div>
            <div className="w-12 h-12 rounded-full bg-revibe-blue/20 flex items-center justify-center text-revibe-blue">
              <span className="material-icons">timer</span>
            </div>
          </div>
          <button className="w-full py-4 bg-revibe-blue text-white rounded-full font-bold text-sm tracking-wide shadow-lg shadow-revibe-blue/20">
            MESSAGE PARTNER
          </button>
        </div>
      </div>

      {/* Success Modal Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-slate-900 rounded-3xl p-8 border border-white/10 shadow-2xl text-center relative overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-revibe-blue/20 rounded-full blur-3xl"></div>
            <div className="relative">
              <div className="w-24 h-24 bg-revibe-blue rounded-full mx-auto flex items-center justify-center mb-6 shadow-xl shadow-revibe-blue/40">
                <span className="material-icons text-5xl text-white">verified</span>
              </div>
              <h2 className="text-3xl font-bold mb-2">Closet Cleared!</h2>
              <p className="text-slate-400 text-lg mb-8">Item will be live in 1 hour. 💸</p>
              
              <div className="bg-slate-800/50 rounded-2xl p-4 mb-8 flex items-center justify-between border border-white/5">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-700">
                    <img alt="Verified item" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDToGC5QMdNpm-DPr1mWlCJqiHk9X71SGJ51C1j97mBgc9ShxpHghIZBN2IxPKPqq_1wbHNw-tNu-QvFHrwZ0ssEnN5UZBOvOCpH6llLpEYs-GRDvrVjdmXnySVYhy-wvrRSIOetTSC_PrfX_h-EG6231OGMo85Ff2sJyhOn_VNQ_Y__YwI-5WIucWnzkJvyjZ4RmPKNtpREKCgsNTeBL6sgQwL5JYfgwgQHIYJV63gciB7Q0uHu9roQgeUOk9WBy1AfeYQQeuerh0" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400">Verified Item</p>
                    <p className="text-sm font-bold">Nike Air Zoom</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-revibe-blue font-bold">₹9,999</p>
                </div>
              </div>

              <div className="flex flex-col space-y-3">
                <button 
                  onClick={() => onNavigate(Screen.SHOP)}
                  className="w-full py-4 bg-revibe-blue text-white rounded-full font-bold text-lg shadow-lg active:scale-95 transition-transform"
                >
                  View My Shop
                </button>
                <button 
                  onClick={() => setShowSuccess(false)}
                  className="w-full py-2 text-slate-400 font-bold text-sm"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackScreen;
