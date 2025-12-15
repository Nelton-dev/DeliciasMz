import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Sidebar from './components/Sidebar';
import RecipeCard from './components/RecipeCard';
import AddRecipe from './components/AddRecipe';
import AIChef from './components/AIChef';
import { ViewState, Recipe, CATEGORIES } from './types';
import { INITIAL_RECIPES } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LANDING);
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleLike = (id: string) => {
    setRecipes(prev => prev.map(recipe => 
      recipe.id === id ? { ...recipe, likes: recipe.likes + 1 } : recipe
    ));
  };

  const handleAddRecipe = (newRecipe: Recipe) => {
    setRecipes([newRecipe, ...recipes]);
    setCurrentView(ViewState.HOME);
  };

  const filteredRecipes = selectedCategory 
    ? recipes.filter(r => r.category === selectedCategory)
    : recipes;

  if (currentView === ViewState.LANDING) {
    return <LandingPage onStart={() => setCurrentView(ViewState.HOME)} />;
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentView={currentView} 
        setView={(view) => {
            setCurrentView(view);
            setSelectedCategory(null); // Reset category filter on nav change
        }}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto pt-16 md:pt-0">
        <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
            
            {/* Header for mobile spacing */}
            
            {currentView === ViewState.HOME && (
                <>
                    <header className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Feed de Receitas</h1>
                        <p className="text-gray-500">O sabor autêntico de Moçambique na sua tela.</p>
                    </header>
                    <div className="space-y-6">
                        {recipes.map(recipe => (
                            <RecipeCard key={recipe.id} recipe={recipe} onLike={handleLike} />
                        ))}
                    </div>
                </>
            )}

            {currentView === ViewState.CATEGORIES && (
                <div>
                    <header className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Categorias</h1>
                    </header>
                    
                    {!selectedCategory ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {CATEGORIES.map(cat => (
                                <button 
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-orange-300 transition text-left"
                                >
                                    <h3 className="text-xl font-semibold text-gray-800">{cat}</h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {recipes.filter(r => r.category === cat).length} receitas
                                    </p>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div>
                             <button 
                                onClick={() => setSelectedCategory(null)}
                                className="mb-4 text-orange-600 font-medium hover:underline flex items-center"
                             >
                                ← Voltar para Categorias
                             </button>
                             <h2 className="text-2xl font-bold mb-6 text-gray-800">{selectedCategory}</h2>
                             <div className="space-y-6">
                                {filteredRecipes.length > 0 ? (
                                    filteredRecipes.map(recipe => (
                                        <RecipeCard key={recipe.id} recipe={recipe} onLike={handleLike} />
                                    ))
                                ) : (
                                    <div className="text-center py-12 text-gray-500">
                                        Nenhuma receita nesta categoria ainda.
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {currentView === ViewState.CREATE && (
                <AddRecipe 
                    onAdd={handleAddRecipe} 
                    onCancel={() => setCurrentView(ViewState.HOME)} 
                />
            )}

            {currentView === ViewState.AI_CHEF && (
                <AIChef />
            )}

        </div>
      </main>
    </div>
  );
};

export default App;