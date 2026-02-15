
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import HeatmapCell from './components/HeatmapCell';
import AIAnalyticView from './components/AIAnalyticView';
import { PRESET_PROFILES, DOMAINS, AGE_BRACKETS } from './constants';
import { HeatmapProfile, RegretNode, LifeDomain } from './types';

const App: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<HeatmapProfile>(PRESET_PROFILES[0]);
  const [selectedNode, setSelectedNode] = useState<RegretNode | null>(null);

  // Helper to find a regret for a specific domain/age-bracket
  const getRegretForCell = (domain: LifeDomain, ageRange: [number, number]): RegretNode | undefined => {
    return selectedProfile.regrets.find(r => 
      r.domain === domain && 
      r.age >= ageRange[0] && 
      r.age <= ageRange[1]
    );
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      <Sidebar 
        selectedProfile={selectedProfile} 
        onSelectProfile={setSelectedProfile} 
      />

      <main className="flex-1 flex flex-col bg-black">
        {/* Header / Summary Section */}
        <section className="p-8 lg:p-12 border-b border-white/10">
          <div className="max-w-5xl mx-auto">
            <h2 className="serif text-4xl font-bold mb-4">{selectedProfile.name}</h2>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl">
              {selectedProfile.summary}
            </p>
          </div>
        </section>

        {/* The Heatmap Visualizer */}
        <section className="flex-1 p-4 lg:p-12 overflow-x-auto">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-[140px_repeat(6,1fr)] gap-2 min-w-[800px]">
              {/* Timeline Header */}
              <div className="h-8 flex items-end pb-2">
                <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Domains / Age</span>
              </div>
              {AGE_BRACKETS.map(bracket => (
                <div key={bracket.label} className="h-8 flex flex-col items-center justify-end pb-2">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">{bracket.label}</span>
                  <span className="text-[9px] text-zinc-600">{bracket.range[0]}-{bracket.range[1]}</span>
                </div>
              ))}

              {/* Grid Rows */}
              {DOMAINS.map(domain => (
                <React.Fragment key={domain}>
                  {/* Domain Label */}
                  <div className="h-12 md:h-16 flex items-center pr-4">
                    <span className="text-[10px] md:text-xs font-semibold text-zinc-500 uppercase leading-none">
                      {domain}
                    </span>
                  </div>
                  {/* Cells */}
                  {AGE_BRACKETS.map(bracket => {
                    const regret = getRegretForCell(domain, bracket.range as [number, number]);
                    return (
                      <HeatmapCell 
                        key={`${domain}-${bracket.label}`}
                        intensity={regret?.intensity || 0}
                        active={selectedNode?.id === regret?.id}
                        label={regret ? `${regret.intensity}/10` : ''}
                        onClick={() => regret && setSelectedNode(regret)}
                      />
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
            
            {/* Color Legend */}
            <div className="mt-8 flex items-center justify-end gap-3 px-4">
               <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest">Mild Regret</span>
               <div className="flex h-2 w-32 rounded-full overflow-hidden border border-white/10">
                 <div className="flex-1 bg-indigo-900" />
                 <div className="flex-1 bg-purple-800" />
                 <div className="flex-1 bg-pink-900" />
                 <div className="flex-1 bg-red-700" />
                 <div className="flex-1 bg-yellow-500" />
               </div>
               <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest">Haunting</span>
            </div>
          </div>
        </section>

        {/* Selected Regret Detail & AI Analysis Section */}
        <section className="bg-zinc-950/50 p-8 lg:p-12 border-t border-white/10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Regret Details */}
            <div className="min-h-[200px]">
              {selectedNode ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="inline-block px-2 py-1 bg-zinc-800 text-[10px] font-bold uppercase rounded mb-4 text-zinc-300">
                    Intensity {selectedNode.intensity}/10 • {selectedNode.isAction ? 'Regret of Action' : 'Regret of Inaction'}
                  </div>
                  <h3 className="serif text-3xl font-bold mb-4">{selectedNode.title}</h3>
                  <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                    {selectedNode.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-zinc-500 italic">
                    <span>Occurred around age {selectedNode.age}</span>
                    <span className="w-1 h-1 bg-zinc-800 rounded-full" />
                    <span>Domain: {selectedNode.domain}</span>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-zinc-600 border-2 border-dashed border-white/5 rounded-2xl p-8">
                  <svg className="w-8 h-8 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <p className="text-center font-medium">Select a colored cell to explore the narrative of that regret.</p>
                </div>
              )}
            </div>

            {/* AI Insight Engine */}
            <div className="lg:h-[400px]">
               <AIAnalyticView profile={selectedProfile} />
            </div>
          </div>
        </section>

        {/* Footer Essay Section */}
        <section className="bg-black p-12 lg:p-24 border-t border-white/10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="serif text-4xl mb-8">What People Realize Too Late</h2>
            <div className="space-y-6 text-zinc-500 leading-relaxed text-lg text-left">
              <p>
                In the behavioral economy of life, we often over-insure against the pain of doing something wrong, and under-insure against the tragedy of doing nothing at all.
              </p>
              <p>
                The heatmap reveals a cold truth: Action regrets have a half-life. They sting, they burn, but they eventually cauterize. Inaction regrets are different. They are radiation. They leak into the following decades, mutating into the "unlived life"—a version of yourself that haunts the hallways of your actual existence.
              </p>
              <p>
                By the time most people reach the "Legacy" stage of the heatmap, the career failures and social embarrassments of their 20s have faded into static. What remains, bright and burning, are the risks not taken, the words not said, and the health sacrificed for currencies that no longer hold value.
              </p>
            </div>
            <div className="mt-12 pt-12 border-t border-white/5">
              <p className="serif italic text-zinc-300">"We have two lives, and the second begins when we realize we only have one."</p>
              <p className="text-[10px] text-zinc-600 mt-2 uppercase tracking-widest">— Confucius (and modern psychology)</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
