import React from 'react';
import { ArrowDown, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] w-full flex flex-col justify-center items-center overflow-hidden">
      
      {/* Background with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background z-10"></div>
        {/* Abstract Neon Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 z-20 flex flex-col items-center text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
            <MapPin size={16} className="text-primary" />
            <span className="text-sm font-semibold tracking-wide text-gray-300 uppercase">Cotonou, Bénin</span>
        </div>

        <h1 className="font-display text-7xl md:text-9xl font-black text-white mb-2 tracking-tighter uppercase drop-shadow-xl">
          Frut<span className="text-primary">izz</span>
        </h1>
        <h2 className="font-display text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600 tracking-tighter mb-8">
          The Fresh Spot.
        </h2>
        
        <p className="font-body text-lg md:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
          Le QG pour chiller à Cotonou. Jus pressés minute, burgers gourmands et ambiance lounge. 
          <span className="block mt-2 text-white font-semibold">Ouvert jusqu'à tard. 🌙</span>
        </p>

        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <a href="#menu" className="group bg-primary text-background font-bold py-4 px-12 rounded-full hover:shadow-[0_0_20px_rgba(110,231,183,0.5)] transition-all duration-300 flex items-center justify-center gap-2">
            La Carte
            <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
          </a>
          <button className="px-12 py-4 rounded-full border border-white/20 hover:bg-white/5 hover:border-white/50 text-white font-semibold transition-all backdrop-blur-sm">
            Réserver une table
          </button>
        </div>

      </div>
    </div>
  );
};

export default Hero;