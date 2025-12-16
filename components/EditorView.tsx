import React, { useState, useEffect, useRef } from 'react';
import { PresentationData, SlideContent, ThemeId } from '../types';
import { ArrowLeft, Download, FileText, ChevronLeft, ChevronRight, Palette, PlusCircle } from 'lucide-react';
import { generatePPTXFile } from '../services/pptxService';
import { generateWordFile } from '../services/wordService';

interface EditorViewProps {
  data: PresentationData;
  onClose: () => void;
  onUpdate: (data: PresentationData) => void;
}

export const EditorView: React.FC<EditorViewProps> = ({ data, onClose, onUpdate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [localData, setLocalData] = useState<PresentationData>(data);
  const [isSaving, setIsSaving] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const slidesEndRef = useRef<HTMLDivElement>(null);

  const currentSlide = localData.slides[currentIndex];

  const handleSlideUpdate = (field: keyof SlideContent, value: string | string[]) => {
    const newSlides = [...localData.slides];
    newSlides[currentIndex] = {
      ...newSlides[currentIndex],
      [field]: value,
    };
    const newData = { ...localData, slides: newSlides };
    setLocalData(newData);
    onUpdate(newData);
  };

  const handleAddSlide = () => {
    const newSlide: SlideContent = {
      title: "New Slide",
      bulletPoints: ["Add your points here"],
      imagePrompt: "Describe image...",
      speakerNotes: "Add speaker notes..."
    };
    
    const newData = {
      ...localData,
      slides: [...localData.slides, newSlide]
    };
    
    setLocalData(newData);
    onUpdate(newData);
    // Switch to the new slide
    setCurrentIndex(newData.slides.length - 1);
  };
  
  const handleThemeChange = (themeId: ThemeId) => {
      const newData = { ...localData, themeId };
      setLocalData(newData);
      onUpdate(newData);
      setShowThemeMenu(false);
  };

  const handleDownloadPPT = async () => {
    setIsSaving(true);
    await generatePPTXFile(localData);
    setIsSaving(false);
  };

  const handleDownloadWord = async () => {
    setIsSaving(true);
    await generateWordFile(localData);
    setIsSaving(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#15161e] animate-in fade-in duration-300">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-6 border-b border-gray-800 bg-[#0f1016] relative">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-full transition text-gray-400 hover:text-white"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-xl font-bold text-white">Edit Presentation</h2>
            <div className="flex items-center gap-2">
                 <span className="text-sm text-gray-400">{localData.topic}</span>
                 <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400 border border-gray-700">
                     Theme: {localData.themeId || 'tech-dark'}
                 </span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3">
           {/* Theme Selector */}
          <div className="relative">
              <button
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 hover:bg-gray-700 transition"
              >
                <Palette size={18} />
                Style
              </button>
              
              {showThemeMenu && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-[#1c1d29] border border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden">
                      <div className="p-2 space-y-1">
                          {[
                              { id: 'modern-blue', label: 'Business Blue', color: 'bg-blue-600' },
                              { id: 'tech-curve-blue', label: 'Tech Curve (AI Lab)', color: 'bg-sky-500' },
                              { id: 'creative-orange', label: 'Creative Orange', color: 'bg-orange-500' },
                              { id: 'corporate-green', label: 'Corporate Green', color: 'bg-emerald-600' },
                              { id: 'contrast-yellow', label: 'Bold Yellow (Dark)', color: 'bg-yellow-400' },
                              { id: 'gradient-purple', label: 'Future Gradient', color: 'bg-purple-600' },
                              { id: 'minimal-red', label: 'Minimal Red', color: 'bg-red-600' },
                              { id: 'tech-dark', label: 'Tech Dark', color: 'bg-gray-600' }
                          ].map((theme) => (
                              <button
                                key={theme.id}
                                onClick={() => handleThemeChange(theme.id as ThemeId)}
                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition text-left ${localData.themeId === theme.id ? 'bg-white/5 text-white' : 'text-gray-400'}`}
                              >
                                  <div className={`w-4 h-4 rounded-full ${theme.color}`}></div>
                                  {theme.label}
                              </button>
                          ))}
                      </div>
                  </div>
              )}
          </div>

          <button
            onClick={handleDownloadWord}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900/30 text-blue-400 border border-blue-500/30 hover:bg-blue-900/50 transition"
          >
            <FileText size={18} />
            {isSaving ? '...' : 'Word'}
          </button>
          <button
            onClick={handleDownloadPPT}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-500 transition shadow-lg shadow-blue-600/20"
          >
            <Download size={18} />
            {isSaving ? 'Exporting...' : 'PPTX'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Slide List */}
        <div className="w-64 bg-[#0f1016] border-r border-gray-800 flex flex-col">
          <div className="p-4 border-b border-gray-800">
             <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Slides</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {localData.slides.map((slide, idx) => (
                <div
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`p-3 rounded-lg cursor-pointer border transition text-sm ${
                    currentIndex === idx
                    ? 'bg-blue-600/20 border-blue-500 text-white'
                    : 'bg-[#1c1d29] border-transparent text-gray-400 hover:border-gray-700'
                }`}
                >
                <div className="font-bold mb-1">Slide {idx + 1}</div>
                <div className="truncate opacity-80">{slide.title}</div>
                </div>
            ))}
            <div ref={slidesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-800">
              <button 
                onClick={handleAddSlide}
                className="w-full flex items-center justify-center gap-2 bg-[#1c1d29] hover:bg-blue-600/20 text-blue-400 hover:text-blue-300 py-3 rounded-lg border border-dashed border-gray-700 hover:border-blue-500/50 transition font-medium"
              >
                  <PlusCircle size={18} />
                  Add Slide
              </button>
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Navigation Controls */}
                <div className="flex items-center justify-between text-gray-400 mb-4">
                    <button 
                        onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                        disabled={currentIndex === 0}
                        className="flex items-center gap-1 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft size={20} /> Previous
                    </button>
                    <span className="text-white font-mono">Slide {currentIndex + 1} of {localData.slides.length}</span>
                    <button 
                        onClick={() => setCurrentIndex(Math.min(localData.slides.length - 1, currentIndex + 1))}
                        disabled={currentIndex === localData.slides.length - 1}
                        className="flex items-center gap-1 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        Next <ChevronRight size={20} />
                    </button>
                </div>

                {/* Edit Form */}
                <div className="bg-[#1c1d29] rounded-xl p-8 border border-gray-800 shadow-xl relative overflow-hidden">
                    {/* Visual hint of theme in editor */}
                     <div className={`absolute top-0 left-0 w-1 h-full ${
                         localData.themeId === 'modern-blue' ? 'bg-blue-600' : 
                         localData.themeId === 'creative-orange' ? 'bg-orange-500' :
                         localData.themeId === 'corporate-green' ? 'bg-emerald-600' : 
                         localData.themeId === 'contrast-yellow' ? 'bg-yellow-400' : 
                         localData.themeId === 'tech-curve-blue' ? 'bg-sky-500' :
                         localData.themeId === 'gradient-purple' ? 'bg-purple-600' :
                         localData.themeId === 'minimal-red' ? 'bg-red-600' :
                         'bg-gray-600'
                     }`}></div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">Slide Title</label>
                            <input
                                value={currentSlide.title}
                                onChange={(e) => handleSlideUpdate('title', e.target.value)}
                                className="w-full bg-[#0f1016] border border-gray-700 rounded-lg p-3 text-white text-xl font-bold focus:border-blue-500 focus:outline-none transition"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">Bullet Points (One per line)</label>
                            <textarea
                                value={currentSlide.bulletPoints.join('\n')}
                                onChange={(e) => handleSlideUpdate('bulletPoints', e.target.value.split('\n'))}
                                rows={6}
                                className="w-full bg-[#0f1016] border border-gray-700 rounded-lg p-3 text-gray-300 leading-relaxed focus:border-blue-500 focus:outline-none transition font-mono text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-green-400 uppercase tracking-wider mb-2">Speaker Notes</label>
                            <textarea
                                value={currentSlide.speakerNotes}
                                onChange={(e) => handleSlideUpdate('speakerNotes', e.target.value)}
                                rows={4}
                                className="w-full bg-[#0f1016] border border-gray-700 rounded-lg p-3 text-gray-400 italic focus:border-green-500 focus:outline-none transition text-sm"
                            />
                        </div>
                        
                         <div>
                            <label className="block text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">Image Prompt</label>
                            <input
                                value={currentSlide.imagePrompt}
                                onChange={(e) => handleSlideUpdate('imagePrompt', e.target.value)}
                                className="w-full bg-[#0f1016] border border-gray-700 rounded-lg p-3 text-gray-400 text-sm focus:border-purple-500 focus:outline-none transition"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};