
import React, { useState } from 'react';
import { PRODUCTS, Product } from '../types';
import { Plus, Filter } from 'lucide-react';

interface FullMenuProps {
  addToCart: (product: Product) => void;
}

const FullMenu: React.FC<FullMenuProps> = ({ addToCart }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'jus' | 'smoothie' | 'food'>('all');

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const categories = [
    { id: 'all', label: 'Tout' },
    { id: 'jus', label: 'Jus Pressés' },
    { id: 'smoothie', label: 'Smoothies' },
    { id: 'food', label: 'Food & Snacks' },
  ];

  return (
    <div className="pt-28 pb-20 px-4 min-h-screen bg-background animate-fade-in">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-7xl font-black text-white mb-4 uppercase tracking-tighter">
            La <span className="text-primary">Carte</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tout est fait sur place à la commande. Pas de conservateurs, pas de blabla. Juste du goût.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 sticky top-24 z-30 py-4 bg-background/80 backdrop-blur-md -mx-4 px-4 border-y border-white/5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all border ${
                activeCategory === cat.id
                  ? 'bg-primary text-black border-primary shadow-[0_0_15px_rgba(110,231,183,0.4)]'
                  : 'bg-surface text-gray-400 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group flex bg-surface border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all">
              <div className="w-1/3 relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute top-2 left-2 bg-black/60 backdrop-blur text-lg rounded-lg px-2 py-1">
                    {product.emoji}
                </div>
              </div>
              <div className="w-2/3 p-4 flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="font-display font-bold text-white text-lg leading-tight">{product.name}</h3>
                        <span className="font-bold text-primary">{product.price}F</span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-3">{product.description}</p>
                </div>
                
                <div className="flex justify-between items-center mt-2">
                    <div className="flex gap-1">
                        {product.tags.slice(0, 1).map(tag => (
                            <span key={tag} className="text-[10px] uppercase font-bold text-gray-400 bg-white/5 px-2 py-1 rounded">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <button 
                        onClick={() => addToCart(product)}
                        className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary transition-colors"
                    >
                        <Plus size={16} />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
            <div className="text-center py-20">
                <p className="text-gray-500 text-xl">Rien à voir ici pour l'instant...</p>
            </div>
        )}

      </div>
    </div>
  );
};

export default FullMenu;
