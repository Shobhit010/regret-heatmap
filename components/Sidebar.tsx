
import React from 'react';
import { PRESET_PROFILES } from '../constants';
import { HeatmapProfile } from '../types';

interface SidebarProps {
  selectedProfile: HeatmapProfile;
  onSelectProfile: (p: HeatmapProfile) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedProfile, onSelectProfile }) => {
  return (
    <div className="w-full lg:w-80 border-r border-white/10 flex flex-col bg-zinc-950">
      <div className="p-8">
        <h1 className="serif text-3xl font-bold mb-2 text-zinc-100">Regret<br/>Heatmap</h1>
        <p className="text-zinc-500 text-sm leading-relaxed">
          The architecture of an unlived life. Mapping the shadows of our decisions across time.
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-6">
        <div>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4 px-4">Life Perspectives</h3>
          <div className="space-y-1">
            {PRESET_PROFILES.map((profile) => (
              <button
                key={profile.name}
                onClick={() => onSelectProfile(profile)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                  selectedProfile.name === profile.name 
                    ? 'bg-white/10 text-white' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                }`}
              >
                <div className="font-medium">{profile.name}</div>
                <div className="text-[10px] opacity-70">Age {profile.age}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-6 border-t border-white/5">
           <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/5">
              <h4 className="text-sm font-semibold text-yellow-500/80 mb-2 italic">The Inaction Bias</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                "In the short run, we regret our actions more. In the long run, we haunt ourselves with our inactions."
              </p>
           </div>
        </div>
      </nav>

      <div className="p-8 border-t border-white/10">
        <button 
          onClick={() => window.alert('Coming soon: Upload your own life data.')}
          className="w-full py-3 bg-zinc-100 text-zinc-900 rounded-lg font-bold text-sm hover:bg-white transition-colors"
        >
          Generate My Heatmap
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
