
import React, { useState, useEffect } from 'react';
import { ShoppingBag, MessageSquare, Menu as MenuIcon, X } from 'lucide-react';
import Hero from './components/Hero';
import Menu from './components/Menu';
import FullMenu from './components/FullMenu';
import About from './components/About';
import Contact from './components/Contact';
import Concierge from './components/Concierge';
import { Product, CartItem } from './types';

// Simple Router Type
type ViewState = 'home' | 'menu' | 'about' | 'contact';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const navigate = (view: ViewState) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-background min-h-screen font-body selection:bg-primary selection:text-black flex flex-col">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          
          <div className="flex items-center gap-4">
            <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <MenuIcon />}
            </button>
            <div 
              className="font-display font-black text-2xl tracking-tighter text-white select-none cursor-pointer"
              onClick={() => navigate('home')}
            >
              FRUT<span className="text-primary">IZZ</span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 font-semibold text-sm tracking-wide text-gray-400">
             <button onClick={() => navigate('home')} className={`hover:text-white transition-colors ${currentView === 'home' ? 'text-white' : ''}`}>ACCUEIL</button>
             <button onClick={() => navigate('menu')} className={`hover:text-primary transition-colors ${currentView === 'menu' ? 'text-primary' : ''}`}>LA CARTE</button>
             <button onClick={() => navigate('about')} className={`hover:text-primary transition-colors ${currentView === 'about' ? 'text-primary' : ''}`}>LE SPOT</button>
             <button onClick={() => navigate('contact')} className={`hover:text-primary transition-colors ${currentView === 'contact' ? 'text-primary' : ''}`}>CONTACT</button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsConciergeOpen(true)}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-white hover:border-primary hover:text-primary transition-all text-xs font-bold uppercase tracking-wider"
            >
              <MessageSquare size={16} />
              <span>Chat</span>
            </button>

            <button className="relative bg-white text-black p-3 rounded-full hover:bg-primary transition-colors group">
              <ShoppingBag size={20} className="group-hover:scale-110 transition-transform" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce-slow">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-24 px-6 md:hidden animate-fade-in">
           <div className="flex flex-col gap-6 text-2xl font-display font-bold text-white uppercase">
             <button onClick={() => navigate('home')} className="text-left py-4 border-b border-white/5">Accueil</button>
             <button onClick={() => navigate('menu')} className="text-left py-4 border-b border-white/5">La Carte</button>
             <button onClick={() => navigate('about')} className="text-left py-4 border-b border-white/5">L'Histoire</button>
             <button onClick={() => navigate('contact')} className="text-left py-4 border-b border-white/5">Infos & Contact</button>
           </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            <Hero />
            {/* Vibe Strip */}
            <div className="w-full bg-primary text-black py-3 overflow-hidden whitespace-nowrap select-none border-y-4 border-black">
              <div className="inline-block animate-marquee font-display font-black text-xl uppercase tracking-widest">
                 COTONOU • FRESH JUICE • GOOD VIBES • OPEN LATE • COTONOU • FRESH JUICE • GOOD VIBES • OPEN LATE • COTONOU • FRESH JUICE • GOOD VIBES • OPEN LATE
              </div>
            </div>
            <Menu addToCart={addToCart} />
            
            {/* Teaser About on Home */}
            <div className="bg-surface py-20 px-4 text-center border-t border-white/5">
                <h3 className="font-display text-4xl font-bold text-white mb-4">C'est plus que du jus.</h3>
                <p className="text-gray-400 max-w-xl mx-auto mb-8">On est là pour donner de la force à Cotonou. Viens checker l'ambiance.</p>
                <button onClick={() => navigate('about')} className="text-primary font-bold hover:underline underline-offset-4">Découvrir l'histoire &rarr;</button>
            </div>
          </>
        )}
        
        {currentView === 'menu' && <FullMenu addToCart={addToCart} />}
        {currentView === 'about' && <About />}
        {currentView === 'contact' && <Contact />}
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-white/5 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="font-display font-black text-2xl text-white tracking-tighter cursor-pointer" onClick={() => navigate('home')}>
                FRUT<span className="text-gray-700">IZZ</span>
            </h2>
            <p className="text-gray-600 text-sm mt-1">© 2024 Cotonou Lifestyle.</p>
          </div>
          <div className="flex gap-6 font-bold text-xs tracking-widest">
             <a href="#" className="text-gray-500 hover:text-accent transition-colors">INSTAGRAM</a>
             <a href="#" className="text-gray-500 hover:text-accent transition-colors">TIKTOK</a>
             <button onClick={() => navigate('contact')} className="text-gray-500 hover:text-accent transition-colors">PLAN D'ACCÈS</button>
          </div>
        </div>
      </footer>

      {/* Floating Chat Button (Mobile) */}
      {!isConciergeOpen && (
        <button 
          onClick={() => setIsConciergeOpen(true)}
          className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary text-black rounded-full shadow-[0_0_20px_rgba(110,231,183,0.4)] flex items-center justify-center z-40 animate-bounce-slow"
        >
          <MessageSquare size={24} fill="currentColor" />
        </button>
      )}

      {/* Concierge Modal (Always available) */}
      <Concierge isOpen={isConciergeOpen} onClose={() => setIsConciergeOpen(false)} />
    </div>
  );
};

export default App;
