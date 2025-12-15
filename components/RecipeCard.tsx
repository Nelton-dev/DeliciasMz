import React, { useState } from 'react';
import { Heart, Clock, Users, ChevronDown, ChevronUp, MessageCircle, Share2, Sparkles } from 'lucide-react';
import { Recipe } from '../types';
import { getChefTip } from '../services/geminiService';

interface RecipeCardProps {
  recipe: Recipe;
  onLike: (id: string) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onLike }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const [loadingTip, setLoadingTip] = useState(false);

  const handleGetTip = async () => {
    if (tip) return;
    setLoadingTip(true);
    const generatedTip = await getChefTip(recipe.title);
    setTip(generatedTip);
    setLoadingTip(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6 transition-all hover:shadow-md">
      {/* Header / Image */}
      <div className="relative h-64 overflow-hidden group">
        <img 
            src={recipe.image} 
            alt={recipe.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-sm uppercase tracking-wide">
            {recipe.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
            <div>
                <h3 className="text-xl font-bold text-gray-900 leading-tight">{recipe.title}</h3>
                <p className="text-sm text-gray-500 flex items-center mt-1">
                    Por <span className="font-semibold text-gray-700 ml-1">{recipe.author.name}</span>
                </p>
            </div>
            <button 
                onClick={() => onLike(recipe.id)}
                className="flex flex-col items-center gap-1 group"
            >
                <Heart 
                    className={`w-6 h-6 transition-colors ${recipe.likes > 0 ? 'fill-red-500 text-red-500' : 'text-gray-400 group-hover:text-red-400'}`} 
                />
                <span className="text-xs text-gray-500 font-medium">{recipe.likes}</span>
            </button>
        </div>

        <p className="text-gray-600 mt-2 line-clamp-2 text-sm">{recipe.description}</p>

        {/* Stats Row */}
        <div className="flex items-center gap-6 mt-4 pb-4 border-b border-gray-100">
            <div className="flex items-center text-gray-500 text-sm">
                <Clock size={16} className="mr-2 text-orange-500" />
                {recipe.prepTime}
            </div>
            <div className="flex items-center text-gray-500 text-sm">
                <Users size={16} className="mr-2 text-orange-500" />
                {recipe.servings} porções
            </div>
        </div>

        {/* Expandable Details */}
        {isExpanded && (
            <div className="mt-4 animate-fadeIn">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Ingredientes</h4>
                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                            {recipe.ingredients.map((ing, idx) => (
                                <li key={idx}>{ing}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Modo de Preparo</h4>
                        <ol className="list-decimal list-inside text-sm text-gray-600 space-y-2">
                            {recipe.instructions.map((inst, idx) => (
                                <li key={idx} className="pl-2">{inst}</li>
                            ))}
                        </ol>
                    </div>
                </div>

                {/* AI Tip Section */}
                <div className="mt-6 bg-purple-50 p-4 rounded-xl border border-purple-100">
                    <div className="flex items-center justify-between">
                        <h5 className="text-purple-800 font-semibold text-sm flex items-center">
                            <Sparkles size={16} className="mr-2" />
                            Dica do Chef IA
                        </h5>
                        {!tip && (
                            <button 
                                onClick={handleGetTip}
                                disabled={loadingTip}
                                className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded hover:bg-purple-300 disabled:opacity-50"
                            >
                                {loadingTip ? 'Gerando...' : 'Ver Dica'}
                            </button>
                        )}
                    </div>
                    {tip && (
                        <p className="text-sm text-purple-700 mt-2 italic">
                            "{tip}"
                        </p>
                    )}
                </div>
            </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between mt-4 pt-2">
            <div className="flex gap-4">
                <button className="flex items-center text-gray-500 hover:text-gray-700 text-sm">
                    <MessageCircle size={18} className="mr-1" />
                    Comentar
                </button>
                <button className="flex items-center text-gray-500 hover:text-gray-700 text-sm">
                    <Share2 size={18} className="mr-1" />
                    Partilhar
                </button>
            </div>
            
            <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center text-orange-600 font-medium text-sm hover:underline"
            >
                {isExpanded ? 'Ver menos' : 'Ver receita completa'}
                {isExpanded ? <ChevronUp size={16} className="ml-1"/> : <ChevronDown size={16} className="ml-1"/>}
            </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;