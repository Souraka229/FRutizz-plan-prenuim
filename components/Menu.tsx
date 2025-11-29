import React from 'react';
import { PRODUCTS, Product } from '../types';
import { Plus, Zap } from 'lucide-react';

interface MenuProps {
  addToCart: (product: Product) => void;
}

const Menu: React.FC<MenuProps> = ({ addToCart }) => {
  return (
    <section id="menu" className="py-24 px-4 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
                <h2 className="font-display text-5xl md:text-6xl font-bold text-white mb-2">
                    Menu <span className="text-accent">Vibes</span>
                </h2>
                <p className="text-gray-400 text-lg">Préparé minute, servi glacé.</p>
            </div>
            <div className="flex gap-2">
                <span className="px-4 py-2 rounded-full border border-white/10 text-xs font-bold uppercase text-primary bg-primary/10">Jus</span>
                <span className="px-4 py-2 rounded-full border border-white/10 text-xs font-bold uppercase text-gray-400 hover:text-white cursor-pointer transition-colors">Snacks</span>
                <span className="px-4 py-2 rounded-full border border-white/10 text-xs font-bold uppercase text-gray-400 hover:text-white cursor-pointer transition-colors">Smoothies</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group relative bg-surface rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300">
              
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent z-10 opacity-80"></div>
                <div className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-md rounded-xl px-3 py-1 text-2xl border border-white/10">
                  {product.emoji}
                </div>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                <div className="flex justify-between items-end mb-2">
                  <h3 className="font-display text-2xl text-white font-bold leading-none">{product.name}</h3>
                  <span className="font-display text-xl text-primary font-bold">{product.price} F</span>
                </div>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                        {product.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-[10px] uppercase font-bold tracking-wider text-gray-500 bg-white/5 px-2 py-1 rounded">
                            {tag}
                            </span>
                        ))}
                    </div>
                    <button 
                    onClick={() => addToCart(product)}
                    className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary transition-colors"
                    >
                    <Plus size={20} />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;