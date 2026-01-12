
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import AppDetails from './pages/AppDetails';
import { SAMPLE_APPS } from './constants';
import { AppMetadata } from './types';
import { ShieldCheck, Mail, Github, Twitter } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'details'>('home');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredApps = useMemo(() => {
    return SAMPLE_APPS.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            app.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory ? app.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleAppClick = (id: string) => {
    setSelectedAppId(id);
    setCurrentView('details');
    window.scrollTo(0, 0);
  };

  const handleHomeClick = () => {
    setCurrentView('home');
    setSelectedAppId(null);
    setSelectedCategory(null);
    setSearchTerm('');
    window.scrollTo(0, 0);
  };

  const selectedApp = useMemo(() => 
    SAMPLE_APPS.find(a => a.id === selectedAppId), [selectedAppId]
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header onSearch={setSearchTerm} onHome={handleHomeClick} />

      <div className="flex-1">
        {currentView === 'home' ? (
          <Home 
            apps={filteredApps} 
            onAppClick={handleAppClick} 
            onCategoryClick={setSelectedCategory} 
          />
        ) : selectedApp ? (
          <AppDetails app={selectedApp} onBack={handleHomeClick} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <h2 className="text-xl font-bold">App not found</h2>
            <button onClick={handleHomeClick} className="mt-4 text-emerald-600 underline">Return Home</button>
          </div>
        )}
      </div>

      <footer className="bg-white border-t border-slate-200 mt-20 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-black">A</span>
                </div>
                <span className="text-xl font-black text-slate-900 tracking-tight">APKFLOW</span>
              </div>
              <p className="text-slate-500 max-w-sm mb-6">
                The most reliable destination for premium Android APKs and MODs. Fast, secure, and always updated.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"><Twitter size={20}/></a>
                <a href="#" className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"><Github size={20}/></a>
                <a href="#" className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"><Mail size={20}/></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-500 hover:text-emerald-600 transition-colors">Popular Games</a></li>
                <li><a href="#" className="text-slate-500 hover:text-emerald-600 transition-colors">Best Social Mods</a></li>
                <li><a href="#" className="text-slate-500 hover:text-emerald-600 transition-colors">Latest Tools</a></li>
                <li><a href="#" className="text-slate-500 hover:text-emerald-600 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-6">Company</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-500 hover:text-emerald-600 transition-colors">About Us</a></li>
                <li><a href="#" className="text-slate-500 hover:text-emerald-600 transition-colors">DMCA</a></li>
                <li><a href="#" className="text-slate-500 hover:text-emerald-600 transition-colors">Contact</a></li>
                <li><a href="#" className="text-slate-500 hover:text-emerald-600 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>&copy; 2024 APKFlow. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-500" />
              <span>Safe and Secure APK Hosting</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
