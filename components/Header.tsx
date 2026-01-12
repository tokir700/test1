
import React, { useState } from 'react';
import { Search, Menu, X, Smartphone, Globe, Shield } from 'lucide-react';
import { CONFIG } from '../constants';

interface HeaderProps {
  onSearch: (term: string) => void;
  onHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onHome }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          onClick={onHome}
          className="flex items-center gap-2 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
            <Smartphone className="text-white" size={24} />
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tight hidden sm:block">
            {CONFIG.siteName.toUpperCase()}
          </span>
        </div>

        {/* Search Bar */}
        <form 
          onSubmit={handleSearchSubmit}
          className="flex-1 max-w-2xl relative group"
        >
          <input 
            type="text"
            placeholder="Search games & apps..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-100 border-none rounded-2xl py-2.5 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500" size={20} />
        </form>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <a href="#" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Games</a>
          <a href="#" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Apps</a>
          <a href="#" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Latest</a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-4 flex flex-col gap-4">
            <a href="#" className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl text-slate-700 font-medium">
              <Globe size={18} /> Browse All
            </a>
            <a href="#" className="flex items-center gap-3 p-3 text-slate-700 font-medium">
              <Shield size={18} /> Safety First
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
