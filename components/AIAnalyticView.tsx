
import React, { useState, useEffect } from 'react';
import { getFutureRegretAnalysis } from '../geminiService';
import { HeatmapProfile } from '../types';

interface AIAnalyticViewProps {
  profile: HeatmapProfile;
}

const AIAnalyticView: React.FC<AIAnalyticViewProps> = ({ profile }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function analyze() {
      setLoading(true);
      const result = await getFutureRegretAnalysis(profile);
      setAnalysis(result);
      setLoading(false);
    }
    analyze();
  }, [profile]);

  return (
    <div className="bg-zinc-900/40 rounded-2xl border border-white/10 p-8 h-full overflow-y-auto">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Future Regret Prediction</h3>
      </div>

      {loading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-4 bg-white/5 rounded w-3/4" />
          <div className="h-4 bg-white/5 rounded w-1/2" />
          <div className="h-32 bg-white/5 rounded w-full" />
        </div>
      ) : (
        <div className="prose prose-invert max-w-none prose-sm leading-relaxed text-zinc-300">
           {analysis?.split('\n').map((line, i) => (
             <p key={i} className="mb-4">
               {line}
             </p>
           ))}
        </div>
      )}

      <div className="mt-8 pt-8 border-t border-white/10">
        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-tighter mb-4">Risk Mitigation Factor</h4>
        <div className="flex gap-4">
          <div className="flex-1 bg-zinc-900 p-3 rounded-lg border border-white/5">
             <div className="text-[10px] text-zinc-500 mb-1">Inaction Potential</div>
             <div className="text-lg font-bold text-red-500/80">High</div>
          </div>
          <div className="flex-1 bg-zinc-900 p-3 rounded-lg border border-white/5">
             <div className="text-[10px] text-zinc-500 mb-1">Self-Actualization Rate</div>
             <div className="text-lg font-bold text-green-500/80">Low</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalyticView;
