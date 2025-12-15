import React from 'react';
import { Sparkles } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="relative h-screen w-full bg-neutral-900 flex flex-col items-center justify-center overflow-hidden">
      {/* Background with texture overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/black-felt.png")',
            backgroundRepeat: 'repeat'
        }}
      ></div>
      
      {/* Content */}
      <div className="z-10 flex flex-col items-center px-6 text-center max-w-lg w-full">
        
        <div className="mb-6 animate-pulse">
            <Sparkles className="w-12 h-12 text-white" />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-wider leading-tight">
          Procurando o<br />que cozinhar?
        </h1>

        <p className="text-gray-300 text-sm md:text-base mb-8 leading-relaxed">
          Descubra as melhores receitas e pratos autênticos da cozinha moçambicana.
          <br />
          Explore, salve e compartilhe os sabores tradicionais de Moçambique.
        </p>

        <button 
          onClick={onStart}
          className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-3 px-8 rounded shadow-lg transform transition hover:scale-105 active:scale-95 mb-12"
        >
          Vamos começar
        </button>

        {/* Circular Dish Image */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white/20 overflow-hidden shadow-2xl mb-8">
            <img 
                src="https://images.unsplash.com/photo-1547516508-4c1f9c7c47ee?q=80&w=1000&auto=format&fit=crop" 
                alt="Prato Moçambicano" 
                className="w-full h-full object-cover"
            />
            {/* Inner glow */}
            <div className="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]"></div>
        </div>

        <div className="absolute bottom-4 text-gray-500 text-xs text-center">
            <p>Criado por: Nelton da Méria Nazaré Ambate</p>
        </div>

      </div>
    </div>
  );
};

export default LandingPage;