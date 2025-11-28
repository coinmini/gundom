import React, { useEffect, useState } from 'react';
import { GundamBasicInfo, GundamDetailData } from '../types';
import { fetchGundamDetails } from '../services/geminiService';

interface DetailViewProps {
  gundam: GundamBasicInfo;
  onBack: () => void;
}

const DetailView: React.FC<DetailViewProps> = ({ gundam, onBack }) => {
  const [data, setData] = useState<GundamDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const details = await fetchGundamDetails(gundam.name, gundam.series);
        setData(details);
      } catch (err) {
        setError("Failed to retrieve confidential data from the Earth Federation database.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [gundam]);

  return (
    <div className="min-h-screen bg-[#0b1120] text-white pt-20 pb-10 px-4">
        {/* Back Button */}
      <button 
        onClick={onBack}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 text-cyan-400 hover:text-cyan-200 transition-colors uppercase tracking-widest text-sm font-bold bg-black/50 p-2 rounded backdrop-blur-sm border border-cyan-500/30"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Return to Archive
      </button>

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column: Visuals & Name */}
            <div className="flex flex-col gap-6 animate-slide-in-left">
                <div className="relative group">
                     {/* Decorative borders */}
                    <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-cyan-500"></div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-cyan-500"></div>
                    
                    <img 
                        src={gundam.imagePlaceholder} 
                        alt={gundam.name}
                        className="w-full h-[500px] object-cover rounded-sm shadow-[0_0_30px_rgba(59,130,246,0.3)] grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent p-6">
                         <h2 className="text-4xl md:text-5xl font-black brand-font text-white mb-1 uppercase tracking-tighter">
                            {gundam.name}
                         </h2>
                         <p className="text-cyan-400 font-mono tracking-widest uppercase text-sm">
                            {gundam.series}
                         </p>
                    </div>
                </div>

                {/* Status Bar */}
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                    <div className="bg-slate-800/50 p-2 border border-slate-700 rounded">
                        <span className="block text-slate-400">STATUS</span>
                        <span className="text-green-400">ACTIVE</span>
                    </div>
                    <div className="bg-slate-800/50 p-2 border border-slate-700 rounded">
                        <span className="block text-slate-400">DATA LINK</span>
                        <span className={loading ? "text-yellow-400 animate-pulse" : "text-cyan-400"}>
                            {loading ? "SYNCING..." : "SECURE"}
                        </span>
                    </div>
                    <div className="bg-slate-800/50 p-2 border border-slate-700 rounded">
                        <span className="block text-slate-400">AUTH</span>
                        <span className="text-red-400">LEVEL 1</span>
                    </div>
                </div>
            </div>

            {/* Right Column: Data */}
            <div className="flex flex-col gap-8 animate-slide-in-right">
                
                {loading ? (
                    <div className="h-full flex flex-col justify-center items-center space-y-4">
                        <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="font-mono text-cyan-400 text-sm animate-pulse">
                            ACCESSING ANAHEIM ELECTRONICS DATABASE...
                        </p>
                        <div className="w-64 h-2 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-500 animate-progress"></div>
                        </div>
                    </div>
                ) : error ? (
                    <div className="p-6 border border-red-500 bg-red-900/20 text-red-200 rounded">
                        <h3 className="text-xl font-bold mb-2">CONNECTION ERROR</h3>
                        <p>{error}</p>
                    </div>
                ) : data ? (
                    <>
                        {/* Description */}
                        <div className="glass-panel p-6 rounded-lg border-l-4 border-cyan-500">
                            <h3 className="text-xl font-bold text-cyan-300 mb-4 uppercase tracking-widest flex items-center gap-2">
                                <span className="w-2 h-2 bg-cyan-300 rounded-full"></span>
                                Tactical Assessment / Lore
                            </h3>
                            <p className="text-slate-300 leading-relaxed text-lg">
                                {data.story}
                            </p>
                        </div>

                        {/* Pilot Info */}
                        <div className="glass-panel p-4 rounded flex items-center justify-between">
                            <span className="text-slate-400 uppercase text-sm font-bold tracking-wider">Designated Pilot</span>
                            <span className="text-xl font-bold text-white font-mono">{data.pilot}</span>
                        </div>

                        {/* Specs Grid */}
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest brand-font">Specifications</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <SpecCard label="Height" value={data.specs.height} />
                                <SpecCard label="Weight" value={data.specs.weight} />
                                <SpecCard label="Power Source" value={data.specs.powerSource} colSpan={2} />
                                <SpecCard label="Armor Material" value={data.specs.armor} colSpan={2} />
                            </div>
                        </div>

                         {/* Weapons */}
                         <div>
                            <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest brand-font">Armament</h3>
                            <div className="flex flex-wrap gap-2">
                                {data.armaments.map((weapon, idx) => (
                                    <span key={idx} className="px-3 py-1 bg-slate-800 border border-slate-600 text-slate-200 text-sm rounded-full">
                                        {weapon}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </>
                ) : null}
            </div>
        </div>
      </div>
    </div>
  );
};

const SpecCard = ({ label, value, colSpan = 1 }: { label: string, value: string, colSpan?: number }) => (
    <div className={`bg-slate-800/40 border border-slate-700 p-3 rounded ${colSpan === 2 ? 'col-span-2' : ''}`}>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{label}</p>
        <p className="text-white font-mono font-medium">{value}</p>
    </div>
);

export default DetailView;
