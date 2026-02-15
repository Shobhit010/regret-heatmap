
import React from 'react';
import { Intensity } from '../types';

interface HeatmapCellProps {
  intensity: Intensity | 0;
  label?: string;
  onClick?: () => void;
  active?: boolean;
}

const HeatmapCell: React.FC<HeatmapCellProps> = ({ intensity, label, onClick, active }) => {
  // Map intensity 1-10 to colors
  // From deep blue (low) to blood orange/gold (high)
  const colors = [
    'bg-zinc-900/50', // 0
    'bg-indigo-900/40', // 1
    'bg-indigo-800/60', // 2
    'bg-indigo-700/80', // 3
    'bg-violet-800/90', // 4
    'bg-purple-800',    // 5
    'bg-pink-900',      // 6
    'bg-red-900',       // 7
    'bg-red-700',       // 8
    'bg-orange-600',    // 9
    'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]' // 10
  ];

  return (
    <div 
      onClick={onClick}
      className={`
        relative w-full h-12 md:h-16 rounded-sm transition-all duration-300 cursor-pointer border border-white/5
        ${colors[intensity]}
        ${active ? 'ring-2 ring-white/50 scale-[1.02] z-10' : 'hover:scale-[1.02] hover:z-10 hover:border-white/20'}
        flex items-center justify-center group
      `}
    >
      {label && (
        <span className="text-[10px] md:text-xs opacity-0 group-hover:opacity-100 transition-opacity font-medium select-none pointer-events-none">
          {label}
        </span>
      )}
      {intensity > 0 && (
        <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-white/30" />
      )}
    </div>
  );
};

export default HeatmapCell;
