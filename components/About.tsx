
import React from 'react';
import { Heart, Star, Music } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-28 pb-20 px-4 min-h-screen bg-background animate-fade-in text-white">
      <div className="max-w-5xl mx-auto space-y-24">
        
        {/* Intro */}
        <section className="text-center space-y-6">
            <span className="inline-block px-3 py-1 rounded border border-accent/30 bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest">
                Since 2015
            </span>
            <h1 className="font-display text-5xl md:text-8xl font-black uppercase leading-none">
                Made in <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Cotonou.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
                Frutizz, c'est pas une franchise. C'est l'histoire de potes qui voulaient juste boire de vrais jus de fruits dans une ambiance qui bouge.
            </p>
        </section>

        {/* Image Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[500px]">
            <div className="relative h-full rounded-3xl overflow-hidden group">
                <img src="https://picsum.photos/id/447/800/1200" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Ambiance" />
                <div className="absolute bottom-0 left-0 p-8 bg-gradient-to-t from-black via-black/50 to-transparent w-full">
                    <h3 className="font-display font-bold text-3xl">La Vibe</h3>
                    <p className="text-gray-300">Néons, bon son, et fraîcheur.</p>
                </div>
            </div>
            <div className="grid grid-rows-2 gap-4 h-full">
                <div className="relative rounded-3xl overflow-hidden group">
                     <img src="https://picsum.photos/id/326/800/600" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Fruits" />
                     <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-transparent transition-all">
                        <span className="font-display font-black text-4xl text-white/20 group-hover:text-white transition-all">FRESH</span>
                     </div>
                </div>
                <div className="bg-surface rounded-3xl p-8 border border-white/5 flex flex-col justify-center items-start relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 bg-primary/10 rounded-full blur-3xl w-32 h-32"></div>
                    <Heart className="text-accent mb-4" size={40} />
                    <h4 className="font-display font-bold text-2xl mb-2">Passion Fruit</h4>
                    <p className="text-gray-400 text-sm">
                        On sélectionne nos fruits nous-mêmes au marché Dantokpa chaque matin. Si c'est pas mûr, on prend pas.
                    </p>
                </div>
            </div>
        </section>

        {/* Values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="space-y-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-primary mx-auto md:mx-0">
                    <Star size={24} />
                </div>
                <h3 className="font-display font-bold text-xl">Qualité Premium</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                    Nos machines pressent doucement pour garder toutes les vitamines. Pas de chauffe, pas de perte.
                </p>
            </div>
            <div className="space-y-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-pop mx-auto md:mx-0">
                    <Music size={24} />
                </div>
                <h3 className="font-display font-bold text-xl">Playlist Curated</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                    Afrobeat, Amapiano, Hip-Hop Chill. L'ambiance sonore est aussi importante que le goût.
                </p>
            </div>
            <div className="space-y-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-accent mx-auto md:mx-0">
                    <Heart size={24} />
                </div>
                <h3 className="font-display font-bold text-xl">Local Love</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                    On soutient les producteurs locaux du Bénin. Ananas d'Allada, Oranges de ... tu connais.
                </p>
            </div>
        </section>

      </div>
    </div>
  );
};

export default About;
