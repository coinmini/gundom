import React from 'react';

interface HeroProps {
  onEnter: () => void;
}

const Hero: React.FC<HeroProps> = ({ onEnter }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050B14]">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.15),transparent_70%)]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900/20 blur-3xl rounded-full"></div>
        {/* Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }}
        ></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        
        {/* Text Content */}
        <div className="md:w-1/2 text-left space-y-6 animate-fade-in-up">
          <div className="inline-block px-3 py-1 border border-red-500/50 rounded text-red-400 text-sm tracking-[0.3em] uppercase">
            Gundam 40th Anniversary
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-white leading-none brand-font neon-red">
            RED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
              ASTRAY
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-lg border-l-4 border-red-600 pl-4">
             MBF-P02 Gundam Astray Red Frame. A masterwork of engineering. 
             Experience the ultimate Mobile Suit encyclopedia.
          </p>

          <button 
            onClick={onEnter}
            className="group relative px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-lg tracking-widest clip-path-slant transition-all duration-300"
            style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
          >
            <span className="relative z-10 flex items-center gap-2">
              ENTER ARCHIVE
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </div>

        {/* Visual Representation (Abstract/Placeholder for Red Astray) */}
        <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
            <div className="relative w-80 h-96 md:w-[500px] md:h-[600px]">
                {/* Decorative Circles */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-red-500/30 rounded-full animate-spin-slow"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] border border-dashed border-white/20 rounded-full"></div>
                
                {/* Image Container */}
                <img 
                    src="https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=1000&auto=format&fit=crop" 
                    alt="Red Astray Representation" 
                    className="w-full h-full object-cover rounded-lg shadow-[0_0_50px_rgba(220,38,38,0.5)] mask-image-gradient"
                    style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                />
                
                {/* Floating HUD Elements */}
                <div className="absolute top-10 right-0 bg-black/80 border border-red-500 p-2 text-xs text-red-400 font-mono">
                    SYS: ONLINE<br/>
                    ID: MBF-P02
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
