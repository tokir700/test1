
import React from 'react';
import { AppMetadata } from '../types';
import { Star, Download } from 'lucide-react';

interface AppCardProps {
  app: AppMetadata;
  onClick: (id: string) => void;
}

const AppCard: React.FC<AppCardProps> = ({ app, onClick }) => {
  return (
    <div 
      onClick={() => onClick(app.id)}
      className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-transparent hover:border-emerald-500/20"
    >
      <div className="flex gap-4">
        <div className="relative shrink-0">
          <img 
            src={app.iconUrl} 
            alt={app.name} 
            className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform"
          />
          {app.modFeatures && (
            <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
              MOD
            </span>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-800 text-lg truncate group-hover:text-emerald-600 transition-colors">
            {app.name}
          </h3>
          <p className="text-slate-500 text-sm truncate">{app.developer}</p>
          
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center gap-1 text-amber-500">
              <Star size={14} fill="currentColor" />
              <span className="text-sm font-semibold">{app.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <Download size={14} />
              <span className="text-sm">{app.size}</span>
            </div>
          </div>
        </div>
      </div>
      
      {app.modFeatures && (
        <div className="mt-3 flex flex-wrap gap-1">
          {app.modFeatures.slice(0, 2).map((feat, idx) => (
            <span key={idx} className="bg-slate-100 text-slate-600 text-[11px] px-2 py-0.5 rounded-md">
              {feat}
            </span>
          ))}
          {app.modFeatures.length > 2 && (
            <span className="text-slate-400 text-[11px] px-1 py-0.5">+{app.modFeatures.length - 2} more</span>
          )}
        </div>
      )}
    </div>
  );
};

export default AppCard;
