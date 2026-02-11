
import React, { useState } from 'react';
import { Screen } from './types';
import ShopScreen from './components/ShopScreen';
import ForYouScreen from './components/ForYouScreen';
import SellScreen from './components/SellScreen';
import CameraScreen from './components/CameraScreen';
import TrackScreen from './components/TrackScreen';
import PromosScreen from './components/PromosScreen';
import DealsScreen from './components/DealsScreen';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SHOP);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.SHOP:
        return <ShopScreen onNavigate={setCurrentScreen} />;
      case Screen.FOR_YOU:
        return <ForYouScreen onNavigate={setCurrentScreen} />;
      case Screen.SELL:
        return <SellScreen onNavigate={setCurrentScreen} />;
      case Screen.CAMERA:
        return <CameraScreen onNavigate={setCurrentScreen} />;
      case Screen.TRACK:
        return <TrackScreen onNavigate={setCurrentScreen} />;
      case Screen.PROMOS:
        return <PromosScreen onNavigate={setCurrentScreen} />;
      case Screen.DEALS:
        return <DealsScreen onNavigate={setCurrentScreen} />;
      default:
        return <ShopScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="max-w-[430px] mx-auto min-h-screen relative overflow-x-hidden flex flex-col bg-background-light shadow-2xl">
      {/* iOS-style top bar space */}
      <div className="h-10 bg-background-light/90 backdrop-blur-md sticky top-0 z-50 px-8 pt-4 flex items-center justify-between text-xs font-black">
        <span>9:41</span>
        <div className="flex gap-1.5">
          <span className="material-icons text-[14px]">signal_cellular_alt</span>
          <span className="material-icons text-[14px]">wifi</span>
          <span className="material-icons text-[14px]">battery_full</span>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto hide-scrollbar">
        {renderScreen()}
      </main>

      {/* Persistent Bottom Nav */}
      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      
      {/* iOS Bottom Indicator */}
      <div className="fixed bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/20 rounded-full z-[60]"></div>
    </div>
  );
};

export default App;
