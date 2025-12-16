import React from 'react';
import { Download, Layout } from 'lucide-react';
import { ProjectCardProps } from '../types';

interface ExtendedCardProps extends ProjectCardProps {
    onClick?: () => void;
}

export const ProjectCard: React.FC<ExtendedCardProps> = ({ title, date, color, onClick }) => {
  return (
    <div 
        onClick={onClick}
        className="group cursor-pointer flex flex-col gap-2"
    >
      {/* Thumbnail Area */}
      <div className={`aspect-[4/3] rounded-xl overflow-hidden relative ${color} transition-all border border-gray-800 group-hover:border-gray-600`}>
        {/* Abstract pattern overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:scale-105 transition-transform duration-700">
             <div className="w-20 h-20 rounded-full bg-white/10 blur-xl"></div>
             <div className="absolute w-16 h-16 bg-white/20 rounded-full blur-lg top-4 right-4"></div>
        </div>
        
        {/* Content Preview */}
        <div className="absolute bottom-3 left-3 right-3">
             <div className="bg-white/90 text-black text-[10px] font-bold px-2 py-0.5 rounded w-fit mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                TEMPLATE
             </div>
        </div>

        {/* Hover Action */}
        <div className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition backdrop-blur-sm">
          <Download size={14} className="text-white" />
        </div>
      </div>
      
      {/* Info Area */}
      <div>
        <h3 className="text-white text-sm font-bold leading-tight group-hover:text-blue-400 transition-colors">
          {title}
        </h3>
        <p className="text-xs text-gray-500 mt-1">{date}</p>
      </div>
    </div>
  );
};