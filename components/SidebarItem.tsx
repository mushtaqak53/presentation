import React from 'react';
import { SidebarItemProps } from '../types';

export const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-colors group ${
        active
          ? 'bg-[#1c1d29] text-white'
          : 'text-gray-400 hover:bg-[#1c1d29] hover:text-gray-200'
      }`}
    >
      <div className="text-gray-500 group-hover:text-gray-300 transition-colors">{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};