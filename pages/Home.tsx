
import React from 'react';
import { AppMetadata } from '../types';
import { CATEGORIES } from '../constants';
import AppCard from '../components/AppCard';
import { Flame, TrendingUp, Clock } from 'lucide-react';

interface HomeProps {
  apps: AppMetadata[];
  onAppClick: (id: string) => void;
  onCategoryClick: (category: string) => void;
}

const Home: React.FC<HomeProps> = ({ apps, onAppClick, onCategoryClick }) => {
  const trending = apps.slice(0, 4);
  const recent = [...apps].reverse().slice(0, 8);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero / Categories */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          Categories
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onCategoryClick(cat.name)}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all group"
            >
              <span className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</span>
              <span className="font-semibold text-slate-700 text-sm">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Flame className="text-orange-500" /> Popular Mods
          </h2>
          <button className="text-emerald-600 font-semibold hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {trending.map((app) => (
            <AppCard key={app.id} app={app} onClick={onAppClick} />
          ))}
        </div>
      </section>

      {/* Recent Updates */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Clock className="text-blue-500" /> Recently Updated
          </h2>
          <button className="text-emerald-600 font-semibold hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recent.map((app) => (
            <div 
              key={app.id}
              onClick={() => onAppClick(app.id)}
              className="bg-white p-3 rounded-xl border border-slate-100 flex items-center gap-3 cursor-pointer hover:border-emerald-300 transition-colors"
            >
              <img src={app.iconUrl} className="w-12 h-12 rounded-lg" alt={app.name} />
              <div className="min-w-0">
                <h4 className="font-bold text-slate-800 text-sm truncate">{app.name}</h4>
                <p className="text-xs text-slate-500">{app.version}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Content Block */}
      <article className="mt-16 p-8 bg-slate-900 text-slate-300 rounded-3xl border border-slate-800">
        <h1 className="text-2xl font-bold text-white mb-4">APKFlow: Your Trusted Hub for Premium Android Apps & MODs</h1>
        <p className="leading-relaxed mb-4">
          Looking for the best modified APKs for your Android device? APKFlow provides a curated selection of 100% working apps and games. 
          Our platform is optimized for speed, offering direct Cloudflare-powered downloads without annoying redirect pages or third-party links.
        </p>
        <p className="leading-relaxed">
          Safety is our priority. Every file uploaded to our R2 storage is scanned and verified. Enjoy unlocked premium features, ad-free experiences, 
          and unlimited resources in your favorite mobile games with our expert MOD collections.
        </p>
      </article>
    </main>
  );
};

export default Home;
