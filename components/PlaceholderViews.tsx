import React from 'react';
import { 
  FileSpreadsheet, 
  FileType, 
  MessageCircle, 
  Folder, 
  Clock, 
  Box, 
  Smartphone, 
  MoreHorizontal,
  Monitor,
  Image as ImageIcon,
  FileText
} from 'lucide-react';

export const DocsView = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400">
    <Monitor size={64} className="mb-4 opacity-20" />
    <h2 className="text-2xl font-bold text-white mb-2">AK Docs</h2>
    <p>Your documentation and guides will appear here.</p>
  </div>
);

export const SharedView = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400">
    <FileText size={64} className="mb-4 opacity-20" />
    <h2 className="text-2xl font-bold text-white mb-2">Shared with You</h2>
    <p>Presentations shared by your team will appear here.</p>
  </div>
);

export const ImagesView = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400">
    <ImageIcon size={64} className="mb-4 opacity-20" />
    <h2 className="text-2xl font-bold text-white mb-2">AI Generated Images</h2>
    <p>Your gallery of AI-generated assets.</p>
  </div>
);

// --- New Feature Views ---

export const AIExcelView = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400 animate-in fade-in zoom-in duration-300">
    <FileSpreadsheet size={64} className="mb-6 text-green-500 opacity-80" />
    <h2 className="text-3xl font-bold text-white mb-3">AI Excel Agent</h2>
    <p className="max-w-md text-center text-lg mb-8">Analyze data, generate formulas, and create charts instantly with AI.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl px-8">
        <div className="bg-[#1c1d29] p-6 rounded-xl border border-gray-800 hover:border-green-500/50 transition cursor-pointer group">
            <h3 className="text-white font-bold mb-2 group-hover:text-green-400">Data Analysis</h3>
            <p className="text-sm">Upload CSV/Excel to get insights.</p>
        </div>
        <div className="bg-[#1c1d29] p-6 rounded-xl border border-gray-800 hover:border-green-500/50 transition cursor-pointer group">
            <h3 className="text-white font-bold mb-2 group-hover:text-green-400">Formula Gen</h3>
            <p className="text-sm">Describe what you need in plain English.</p>
        </div>
    </div>
  </div>
);

export const AIChatPDFView = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400 animate-in fade-in zoom-in duration-300">
    <FileType size={64} className="mb-6 text-red-500 opacity-80" />
    <h2 className="text-3xl font-bold text-white mb-3">Chat with PDF</h2>
    <p className="max-w-md text-center text-lg mb-8">Upload your PDF documents and ask questions, summarize content, or extract data.</p>
    <button className="px-8 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold transition shadow-lg shadow-red-900/20">
        Upload Document
    </button>
  </div>
);

export const AIChatView = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400 animate-in fade-in zoom-in duration-300">
    <MessageCircle size={64} className="mb-6 text-blue-500 opacity-80" />
    <h2 className="text-3xl font-bold text-white mb-3">General AI Chat</h2>
    <p className="max-w-md text-center text-lg mb-8">Your versatile AI assistant for writing, coding, and creative tasks.</p>
    <div className="w-full max-w-2xl px-4 relative">
        <input 
            type="text" 
            placeholder="Ask anything..." 
            className="w-full bg-[#1c1d29] border border-gray-700 rounded-2xl p-4 pl-6 text-white focus:border-blue-500 focus:outline-none shadow-xl" 
        />
        <div className="absolute right-6 top-1/2 -translate-y-1/2 p-2 bg-blue-600 rounded-lg cursor-pointer">
            <MessageCircle size={16} className="text-white" />
        </div>
    </div>
  </div>
);

interface GenericViewProps {
    icon: React.ElementType;
    title: string;
    description: string;
    color?: string;
}

export const GenericView: React.FC<GenericViewProps> = ({ icon: Icon, title, description, color = "text-purple-500" }) => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400 animate-in fade-in zoom-in duration-300">
    <Icon size={64} className={`mb-6 opacity-80 ${color}`} />
    <h2 className="text-3xl font-bold text-white mb-3">{title}</h2>
    <p className="max-w-md text-center text-lg">{description}</p>
    <div className="mt-8 flex gap-2">
        <span className="px-3 py-1 bg-gray-800 rounded-full text-xs font-mono uppercase tracking-wider text-gray-500">Coming Soon</span>
    </div>
  </div>
);