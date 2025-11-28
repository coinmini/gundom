import React, { useState } from 'react';
import Hero from './components/Hero';
import GundamList from './components/GundamList';
import DetailView from './components/DetailView';
import { GundamBasicInfo } from './types';

// Initial curated list of Mobile Suits
// Using high quality generic picsum or specific color-graded imagery to simulate the distinct look
const INITIAL_GUNDAMS: GundamBasicInfo[] = [
  {
    id: "RX-78-2",
    name: "RX-78-2 Gundam",
    series: "Mobile Suit Gundam",
    imagePlaceholder: "https://images.unsplash.com/photo-1626242407567-28562725e119?q=80&w=1000&auto=format&fit=crop", 
    accentColor: "blue"
  },
  {
    id: "MSN-04",
    name: "Sazabi",
    series: "Char's Counterattack",
    imagePlaceholder: "https://images.unsplash.com/photo-1535581652167-3d6693c03aab?q=80&w=1000&auto=format&fit=crop", // Red tone
    accentColor: "red"
  },
  {
    id: "MBF-P02",
    name: "Gundam Astray Red Frame",
    series: "Gundam SEED Astray",
    imagePlaceholder: "https://images.unsplash.com/photo-1596727147705-54a9d0c93678?q=80&w=1000&auto=format&fit=crop",
    accentColor: "red"
  },
  {
    id: "XXXG-00W0",
    name: "Wing Gundam Zero",
    series: "Gundam Wing: Endless Waltz",
    imagePlaceholder: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop", // Angelic/Space
    accentColor: "cyan"
  },
  {
    id: "ASW-G-08",
    name: "Gundam Barbatos",
    series: "Iron-Blooded Orphans",
    imagePlaceholder: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=968&auto=format&fit=crop", // Gritty/Industrial
    accentColor: "yellow"
  },
  {
    id: "RX-93",
    name: "Nu Gundam",
    series: "Char's Counterattack",
    imagePlaceholder: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1000&auto=format&fit=crop",
    accentColor: "indigo"
  },
  {
    id: "ZGMF-X20A",
    name: "Strike Freedom",
    series: "Gundam SEED Destiny",
    imagePlaceholder: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=1000&auto=format&fit=crop", // Gold/Blue
    accentColor: "yellow"
  },
  {
    id: "GN-001",
    name: "Gundam Exia",
    series: "Gundam 00",
    imagePlaceholder: "https://images.unsplash.com/photo-1504333638930-c8787321eee0?q=80&w=1000&auto=format&fit=crop",
    accentColor: "green"
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<'hero' | 'list' | 'detail'>('hero');
  const [selectedGundam, setSelectedGundam] = useState<GundamBasicInfo | null>(null);

  const handleEnter = () => {
    setView('list');
  };

  const handleSelectGundam = (gundam: GundamBasicInfo) => {
    setSelectedGundam(gundam);
    setView('detail');
  };

  const handleBack = () => {
    setView('list');
    setSelectedGundam(null);
  };

  return (
    <div className="font-sans">
      
      {/* Navbar / HUD Overlay */}
      {view !== 'hero' && (
        <nav className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center bg-gradient-to-b from-[#0b1120] to-transparent pointer-events-none">
          <div className="pointer-events-auto">
             <span className="text-xl font-bold font-orbitron text-white tracking-widest border-b-2 border-red-600 pb-1">
               GUNDAM<span className="text-blue-500">ARCHIVE</span>
             </span>
          </div>
          <div className="font-mono text-xs text-blue-400 animate-pulse">
            SYS.ONLINE // 40TH_ANNIV_EDITION
          </div>
        </nav>
      )}

      {/* View Routing */}
      {view === 'hero' && <Hero onEnter={handleEnter} />}
      
      {view === 'list' && (
        <GundamList 
          gundams={INITIAL_GUNDAMS} 
          onSelect={handleSelectGundam} 
        />
      )}
      
      {view === 'detail' && selectedGundam && (
        <DetailView 
          gundam={selectedGundam} 
          onBack={handleBack} 
        />
      )}
    </div>
  );
};

export default App;
