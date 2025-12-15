import React, { useState } from 'react';
import { Camera, Save } from 'lucide-react';
import { Recipe, CATEGORIES } from '../types';

interface AddRecipeProps {
  onAdd: (recipe: Recipe) => void;
  onCancel: () => void;
}

const AddRecipe: React.FC<AddRecipeProps> = ({ onAdd, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newRecipe: Recipe = {
      id: Date.now().toString(),
      title,
      description,
      category,
      image: imagePreview || 'https://picsum.photos/400/300', // Fallback
      author: {
        id: 'me',
        name: 'Você', // Hardcoded for demo
        avatar: 'https://picsum.photos/200'
      },
      likes: 0,
      prepTime: 'N/A', // Simplified for demo
      servings: 2, // Default
      ingredients: ingredients.split('\n').filter(i => i.trim()),
      instructions: instructions.split('\n').filter(i => i.trim()),
      comments: []
    };

    onAdd(newRecipe);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Nova Receita</h2>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        
        {/* Image Upload */}
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg h-48 bg-gray-50 cursor-pointer hover:bg-gray-100 transition relative overflow-hidden">
            <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                onChange={handleImageChange}
                accept="image/*"
            />
            {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
                <div className="text-center text-gray-500">
                    <Camera className="w-10 h-10 mx-auto mb-2 text-gray-400" />
                    <span className="text-sm">Toque para adicionar foto do prato</span>
                </div>
            )}
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Prato</label>
            <input 
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Ex: Matapa de Siri"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
            <select 
                className="w-full border border-gray-300 rounded-md p-3"
                value={category}
                onChange={e => setCategory(e.target.value)}
            >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição Curta</label>
            <textarea 
                className="w-full border border-gray-300 rounded-md p-3 h-20"
                placeholder="Conte um pouco sobre este prato..."
                value={description}
                onChange={e => setDescription(e.target.value)}
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ingredientes (um por linha)</label>
            <textarea 
                required
                className="w-full border border-gray-300 rounded-md p-3 h-32 font-mono text-sm"
                placeholder="- 1kg de arroz&#10;- 2 cebolas"
                value={ingredients}
                onChange={e => setIngredients(e.target.value)}
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Modo de Preparo (um passo por linha)</label>
            <textarea 
                required
                className="w-full border border-gray-300 rounded-md p-3 h-32 font-mono text-sm"
                placeholder="1. Lave bem as verduras&#10;2. Refogue a cebola"
                value={instructions}
                onChange={e => setInstructions(e.target.value)}
            />
        </div>

        <div className="flex gap-4 pt-4">
            <button 
                type="button" 
                onClick={onCancel}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50"
            >
                Cancelar
            </button>
            <button 
                type="submit" 
                className="flex-1 py-3 bg-orange-600 text-white rounded-md font-medium hover:bg-orange-700 flex justify-center items-center gap-2"
            >
                <Save size={20} />
                Publicar Receita
            </button>
        </div>

      </form>
    </div>
  );
};

export default AddRecipe;