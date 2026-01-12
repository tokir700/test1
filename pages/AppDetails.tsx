
import React from 'react';
import { AppMetadata } from '../types';
import { CONFIG } from '../constants';
import { ChevronLeft, Download, ShieldCheck, Share2, Info, CheckCircle2 } from 'lucide-react';

interface AppDetailsProps {
  app: AppMetadata;
  onBack: () => void;
}

const AppDetails: React.FC<AppDetailsProps> = ({ app, onBack }) => {
  const downloadUrl = `${CONFIG.downloadDomain}${app.r2Path}`;

  const handleDownload = () => {
    // In a real app, this might trigger a download count event before redirecting
    window.open(downloadUrl, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in zoom-in duration-300">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-medium transition-colors"
      >
        <ChevronLeft size={20} /> Back to Browse
      </button>

      {/* Main Info Header */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 mb-8">
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
          <img 
            src={app.iconUrl} 
            alt={app.name} 
            className="w-32 h-32 md:w-40 md:h-40 rounded-[2rem] shadow-xl"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-black text-slate-900 mb-2">{app.name}</h1>
            <p className="text-emerald-600 font-semibold mb-4 text-lg">{app.developer}</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-3 bg-slate-50 rounded-2xl">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Rating</p>
                <p className="text-lg font-bold text-slate-800">{app.rating} ★</p>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-2xl">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Size</p>
                <p className="text-lg font-bold text-slate-800">{app.size}</p>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-2xl">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Downloads</p>
                <p className="text-lg font-bold text-slate-800">{app.downloads}</p>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-2xl">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Version</p>
                <p className="text-lg font-bold text-slate-800">v{app.version.split('.')[0]}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleDownload}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-100 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 active:scale-95"
              >
                <Download size={24} /> Download APK ({app.size})
              </button>
              <button className="px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Descriptions & MOD info */}
        <div className="lg:col-span-2 space-y-8">
          {/* MOD Features */}
          {app.modFeatures && (
            <section className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100">
              <h2 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-emerald-500" /> MOD Features
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {app.modFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-emerald-800 font-medium">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> {feat}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Screenshots */}
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Screenshots</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
              {app.screenshots.map((src, idx) => (
                <img 
                  key={idx} 
                  src={src} 
                  className="h-64 rounded-2xl snap-start shadow-md border border-slate-100" 
                  alt={`${app.name} screenshot ${idx + 1}`} 
                />
              ))}
            </div>
          </section>

          {/* Description */}
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Description</h2>
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p>{app.description}</p>
            </div>
          </section>
        </div>

        {/* Right Column: Sidebar info */}
        <div className="space-y-6">
          <section className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Info size={18} className="text-slate-400" /> Technical Specs
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500 text-sm">Package Name</span>
                <span className="text-slate-800 text-sm font-medium">{app.packageName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500 text-sm">Last Updated</span>
                <span className="text-slate-800 text-sm font-medium">{app.lastUpdated}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500 text-sm">Category</span>
                <span className="text-slate-800 text-sm font-medium">{app.category}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500 text-sm">Developer</span>
                <span className="text-slate-800 text-sm font-medium">{app.developer}</span>
              </div>
            </div>
          </section>

          <section className="bg-slate-900 rounded-3xl p-6 text-white text-center">
            <ShieldCheck className="mx-auto text-emerald-400 mb-3" size={40} />
            <h3 className="font-bold text-lg mb-2">Verified & Safe</h3>
            <p className="text-slate-400 text-sm">
              All APKs are manually tested and scanned for malware before being added to our servers.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
