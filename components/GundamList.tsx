import React from 'react';
import { GundamBasicInfo } from '../types';

interface GundamListProps {
  gundams: GundamBasicInfo[];
  onSelect: (gundam: GundamBasicInfo) => void;
}

const GundamList: React.FC<GundamListProps> = ({ gundams, onSelect }) => {
  return (
    <div className="min-h-screen bg-[#0b1120] p-6 pt-24">
      <div className="container mx-auto">
        <div className="mb-12 border-b border-slate-800 pb-4">
             <h2 className="text-4xl md:text-5xl font-bold text-white brand-font uppercase tracking-tighter">
                Mobile Suit <span className="text-blue-500">Database</span>
             </h2>
             <p className="text-slate-400 mt-2 font-mono">Select a unit to view classified data.</p>
        </div>
       
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {gundams.map((gundam) => (
            <div 
              key={gundam.id}
              onClick={() => onSelect(gundam)}
              className="group relative h-[400px] cursor-pointer rounded-xl overflow-hidden border border-slate-800 bg-slate-900 transition-all duration-300 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:-translate-y-2"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img 
                  src={gundam.imagePlaceholder} 
                  alt={gundam.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90"></div>
              </div>

              {/* Card Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                    <p className="text-xs font-mono text-blue-400 mb-1 tracking-widest uppercase">
                        {gundam.series}
                    </p>
                    <h3 className="text-2xl font-bold text-white brand-font uppercase leading-tight mb-2">
                        {gundam.name}
                    </h3>
                    <div className={`h-1 w-12 rounded bg-${gundam.accentColor}-500 transition-all duration-300 group-hover:w-24`}></div>
                    
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center text-sm font-bold text-slate-300">
                        ACCESS DATA <span className="ml-2 text-blue-400">&rarr;</span>
                    </div>
                </div>
              </div>

              {/* Decorative Tech Overlay */}
              <div className="absolute top-4 right-4 text-[10px] text-slate-500 font-mono border border-slate-700 px-2 py-0.5 rounded opacity-50 group-hover:opacity-100">
                ID: {gundam.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GundamList;
