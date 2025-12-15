import React from 'react';
import { Home, List, Salad, ChefHat, PlusSquare, Menu, X } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, setIsOpen }) => {
  
  const menuItems = [
    { id: ViewState.HOME, label: 'Início', icon: Home, color: 'text-blue-600' },
    { id: ViewState.CATEGORIES, label: 'Categorias', icon: List, color: 'text-green-600' },
    { id: ViewState.AI_CHEF, label: 'Chef IA', icon: ChefHat, color: 'text-purple-600' },
    { id: ViewState.CREATE, label: 'Criar Receita', icon: PlusSquare, color: 'text-orange-600' },
  ];

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="md:hidden fixed top-0 left-0 w-full h-16 bg-white shadow-md z-40 flex items-center px-4 justify-between">
        <div className="flex items-center gap-2">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-md hover:bg-gray-100">
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <span className="font-bold text-xl text-gray-800">DelíciasMZ</span>
        </div>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div 
            className="md:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50
        w-64 bg-white shadow-xl md:shadow-none border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 flex flex-col h-full
      `}>
        {/* Header Image (Simulated from screenshot) */}
        <div className="h-40 w-full relative">
            <img 
                src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1000&auto=format&fit=crop" 
                alt="Food Header"
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                <h2 className="text-white font-bold text-2xl drop-shadow-md">DelíciasMZ</h2>
            </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.id;
                    return (
                        <li key={item.id}>
                            <button
                                onClick={() => {
                                    setView(item.id);
                                    setIsOpen(false);
                                }}
                                className={`w-full flex items-center px-6 py-4 text-left transition-colors
                                    ${isActive ? 'bg-orange-50 border-r-4 border-orange-500' : 'hover:bg-gray-50'}
                                `}
                            >
                                <div className={`p-2 rounded-lg bg-opacity-10 mr-4 ${isActive ? 'bg-orange-500 text-orange-600' : 'bg-gray-200 text-gray-500'}`}>
                                    <Icon size={24} className={isActive ? 'text-orange-600' : 'text-gray-500'} />
                                </div>
                                <span className={`font-medium text-lg ${isActive ? 'text-gray-900' : 'text-gray-600'}`}>
                                    {item.label}
                                </span>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </nav>

        {/* Footer Info */}
        <div className="p-6 border-t border-gray-100 bg-gray-50">
            <p className="text-xs text-gray-400 text-center">
                © 2024 DelíciasMZ<br/>Nelton da Méria Nazaré Ambate
            </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;