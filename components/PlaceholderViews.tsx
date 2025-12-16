import React from 'react';
import { FileText, Monitor, Image as ImageIcon } from 'lucide-react';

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