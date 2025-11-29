
import React from 'react';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-28 pb-20 px-4 min-h-screen bg-background animate-fade-in">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
        
        {/* Info Column */}
        <div className="space-y-12">
            <div>
                <h1 className="font-display text-5xl md:text-6xl font-black text-white mb-6 uppercase">
                    On se capte ?
                </h1>
                <p className="text-gray-400 text-lg">
                    Passe nous voir pour un jus, un burger ou juste dire coucou.
                </p>
            </div>

            <div className="space-y-6">
                <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-surface border border-white/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                        <MapPin size={28} />
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-xl mb-1">Le Spot</h3>
                        <p className="text-gray-400">Quartier Haie Vive,<br/>Rue des Cocotiers, Cotonou</p>
                        <p className="text-sm text-gray-500 mt-2">Juste à côté du supermarché du coin.</p>
                    </div>
                </div>

                <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-surface border border-white/10 rounded-xl flex items-center justify-center text-pop shrink-0">
                        <Clock size={28} />
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-xl mb-1">Horaires</h3>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-gray-400 text-sm">
                            <span>Lundi - Jeudi</span>
                            <span className="text-white text-right">10h - 23h</span>
                            <span>Vendredi - Samedi</span>
                            <span className="text-white text-right">10h - 02h</span>
                            <span>Dimanche</span>
                            <span className="text-white text-right">14h - 23h</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-surface border border-white/10 rounded-xl flex items-center justify-center text-accent shrink-0">
                        <Phone size={28} />
                    </div>
                    <div>
                        <h3 className="text-white font-bold text-xl mb-1">Contact</h3>
                        <p className="text-gray-400 mb-2">+229 97 00 00 00</p>
                        <p className="text-gray-400">hello@frutizz-cotonou.com</p>
                        <div className="flex gap-4 mt-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center transition-colors text-white">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center transition-colors text-white">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Map Column */}
        <div className="h-[500px] lg:h-auto bg-surface rounded-3xl overflow-hidden border border-white/5 relative group">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.086470395378!2d2.4173!3d6.3551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023555555555555%3A0x5555555555555555!2sHaie%20Vive%2C%20Cotonou!5e0!3m2!1sen!2sbj!4v1620000000000!5m2!1sen!2sbj" 
                width="100%" 
                height="100%" 
                style={{border:0, filter: 'grayscale(1) invert(1) contrast(1.2) brightness(0.8)'}} 
                allowFullScreen={true} 
                loading="lazy"
                className="opacity-60 group-hover:opacity-100 transition-opacity duration-500"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-3xl shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]"></div>
            
            {/* Fake Pin Overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 backdrop-blur-md px-4 py-2 rounded-lg border border-primary/50 text-center pointer-events-none">
                <span className="block text-primary font-bold text-xs uppercase tracking-widest">Nous sommes ici</span>
                <span className="font-display font-black text-white text-xl">FRUTIZZ</span>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
