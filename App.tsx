import React, { useState, useRef } from 'react';
import {
  FileText,
  Search,
  Folder,
  MessageCircle,
  LayoutTemplate,
  Sparkles,
  Youtube,
  Twitter,
  Disc,
  ArrowRight,
  Plus,
  Clock,
  Box,
  Smartphone,
  FileSpreadsheet,
  FileType,
  MoreHorizontal
} from 'lucide-react';
import { SidebarItem } from './components/SidebarItem';
import { ProjectCard } from './components/ProjectCard';
import { EditorView } from './components/EditorView';
import { 
    AIExcelView, 
    AIChatPDFView, 
    AIChatView, 
    GenericView 
} from './components/PlaceholderViews';
import { generatePresentationContent } from './services/geminiService';
import { PresentationData } from './types';
import { MOCK_TEMPLATES, BLANK_TEMPLATE } from './data/mockData';

type TopTab = 'Generate' | 'Themes' | 'My Presentation';
type SidebarView = 'presentation' | 'excel' | 'chatpdf' | 'chat' | 'more' | 'files' | 'history' | 'resources' | 'app';

export default function App() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('Generate');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTab, setActiveTab] = useState<TopTab>('Generate');
  const [activeSidebar, setActiveSidebar] = useState<SidebarView>('presentation');
  
  // Editor State
  const [isEditing, setIsEditing] = useState(false);
  const [presentationData, setPresentationData] = useState<PresentationData | null>(null);

  const handleGenerate = async () => {
    if (!topic) return alert('Please enter a topic!');
    if (!process.env.API_KEY) return alert('API Key missing! Please set process.env.API_KEY.');
    
    setLoading(true);
    setStatusText('Thinking...');

    try {
      const data = await generatePresentationContent(topic);
      data.createdAt = "Just now";
      data.category = "Business&Finance"; 
      
      setPresentationData(data);
      setIsEditing(true);
      setTopic('');
    } catch (error) {
      console.error('Error generating file:', error);
      alert('Failed to generate presentation. Check console for details.');
    } finally {
      setLoading(false);
      setStatusText('Generate');
    }
  };

  const handleCreateBlank = () => {
      const blankData = {...BLANK_TEMPLATE};
      blankData.createdAt = "Just now";
      setPresentationData(blankData);
      setIsEditing(true);
  };

  const handleTemplateClick = (template: PresentationData) => {
      setPresentationData(template);
      setIsEditing(true);
  };

  const getCategoryColor = (category?: string) => {
      switch(category) {
          case 'Business&Finance': return 'bg-blue-900/40';
          case 'Marketing': return 'bg-purple-900/40';
          case 'Education': return 'bg-emerald-900/40';
          case 'Culture&Arts': return 'bg-orange-900/40';
          case 'Minimal': return 'bg-gray-800';
          default: return 'bg-indigo-900/40';
      }
  };

  const categories = ['All', 'Education', 'Business&Finance', 'Marketing', 'Culture&Arts', 'Minimal', 'Light'];

  // --- Render Logic ---

  if (isEditing && presentationData) {
      return (
          <EditorView 
            data={presentationData} 
            onClose={() => setIsEditing(false)} 
            onUpdate={setPresentationData}
          />
      );
  }

  const renderMainContent = () => {
      switch(activeSidebar) {
          case 'excel':
              return <AIExcelView />;
          case 'chatpdf':
              return <AIChatPDFView />;
          case 'chat':
              return <AIChatView />;
          case 'files':
              return <GenericView icon={Folder} title="File Manager" description="Access all your generated documents and assets here." color="text-yellow-500" />;
          case 'history':
              return <GenericView icon={Clock} title="Chat History" description="View your past conversations and generated content." color="text-orange-500" />;
          case 'resources':
              return <GenericView icon={Box} title="Resources" description="Templates, tutorials, and guides to help you create." color="text-pink-500" />;
          case 'app':
              return <GenericView icon={Smartphone} title="Mobile App" description="Download the MA P AI app for iOS and Android." color="text-teal-500" />;
          case 'more':
              return <GenericView icon={MoreHorizontal} title="More Tools" description="Explore additional AI tools and settings." color="text-gray-400" />;
          case 'presentation':
          default:
              return (
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <div className="max-w-6xl mx-auto">
                  
                  {/* HERO SECTION */}
                  <div className="text-center py-10 fade-in">
                    <h1 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
                      Fast and Smart AI Presentation Agent <br />
                      <span className="text-gray-400 font-sans text-3xl md:text-4xl font-light block mt-4">— create slides in seconds.</span>
                    </h1>
                    
                    {/* Input Box */}
                    <div className="max-w-3xl mx-auto bg-[#1c1d29] rounded-3xl border border-gray-700/50 p-4 shadow-2xl relative group focus-within:border-blue-500/50 transition-all">
                      <textarea
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleGenerate();
                          }
                        }}
                        placeholder="Describe what you want for your slides, e.g., Create slides on the impact of AI on society. The agent will generate a full presentation for you like a human assistant."
                        className="w-full bg-transparent text-gray-200 placeholder-gray-500 resize-none outline-none h-24 p-2 text-base font-light"
                      />
                      
                      <div className="flex items-center justify-between mt-2 px-2">
                         <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 transition">
                            <Plus size={20} />
                         </button>
                         
                         <button 
                           onClick={handleGenerate}
                           disabled={loading || !topic}
                           className={`p-2 rounded-full transition-all ${
                             topic ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20' : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                           }`}
                         >
                           {loading ? <Sparkles size={20} className="animate-spin" /> : <ArrowRight size={20} />}
                         </button>
                      </div>
                    </div>
                  </div>
      
                  {/* THEMES SECTION */}
                  <div className="mt-8">
                     <h3 className="text-lg font-bold text-white mb-4">Themes</h3>
                     
                     {/* Filters */}
                     <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-2 no-scrollbar">
                        {categories.map(cat => (
                          <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap border transition-all ${
                              activeCategory === cat 
                                ? 'bg-white text-black border-white font-medium' 
                                : 'bg-transparent text-gray-400 border-gray-800 hover:border-gray-600'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                     </div>
      
                     {/* Grid */}
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-500 slide-in-from-bottom-4">
                        
                        {/* Blank Template Card */}
                        <div 
                          onClick={handleCreateBlank}
                          className="aspect-[4/3] bg-[#1c1d29] border border-gray-800 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-gray-600 transition group"
                        >
                           <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 group-hover:bg-gray-700 group-hover:text-white transition">
                              <Plus size={24} />
                           </div>
                           <span className="mt-3 text-sm font-medium text-gray-400 group-hover:text-white">Start Blank</span>
                        </div>
      
                        {/* Template Cards */}
                        {(activeCategory === 'All' 
                          ? MOCK_TEMPLATES 
                          : MOCK_TEMPLATES.filter(t => t.category === activeCategory)
                        ).map((template, idx) => (
                            <ProjectCard
                                key={idx}
                                title={template.mainTitle}
                                date={template.category || "Template"}
                                color={getCategoryColor(template.category)}
                                onClick={() => handleTemplateClick(template)}
                            />
                        ))}
                     </div>
                  </div>
      
                </div>
              </div>
              );
      }
  };

  return (
    <div className="flex h-screen bg-[#0f1016] text-white font-sans overflow-hidden selection:bg-blue-500/30">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f1016] flex flex-col border-r border-gray-800 z-20 overflow-y-auto">
        <div className="p-5">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8 px-2">
            <span className="text-2xl font-black tracking-tighter">
              <span className="text-blue-500">MA</span> P <span className="text-blue-500">AI</span>
            </span>
          </div>

          {/* Primary Nav */}
          <div className="space-y-1 mb-8">
            <div 
                onClick={() => setActiveSidebar('presentation')}
                className={`p-3 rounded-xl flex items-center gap-3 cursor-pointer border transition-all ${
                    activeSidebar === 'presentation' 
                    ? 'bg-[#1c1d29] text-white border-blue-500/30 shadow-lg shadow-blue-500/10' 
                    : 'text-gray-400 border-transparent hover:bg-[#1c1d29] hover:text-white'
                }`}
            >
               <LayoutTemplate size={20} className={activeSidebar === 'presentation' ? 'text-blue-400' : ''} />
               <span className="font-semibold text-sm">AI Presentation</span>
            </div>
            
            <SidebarItem icon={<FileSpreadsheet size={20} />} label="AI Excel" active={activeSidebar === 'excel'} onClick={() => setActiveSidebar('excel')} />
            <SidebarItem icon={<FileType size={20} />} label="AI ChatPDF" active={activeSidebar === 'chatpdf'} onClick={() => setActiveSidebar('chatpdf')} />
            <SidebarItem icon={<MessageCircle size={20} />} label="AI Chat" active={activeSidebar === 'chat'} onClick={() => setActiveSidebar('chat')} />
            <SidebarItem icon={<Box size={20} />} label="More" active={activeSidebar === 'more'} onClick={() => setActiveSidebar('more')} />
          </div>

          <div className="h-px bg-gray-800 my-4 mx-2"></div>

          {/* Secondary Nav */}
          <div className="space-y-1">
             <SidebarItem icon={<Folder size={20} />} label="Files" active={activeSidebar === 'files'} onClick={() => setActiveSidebar('files')} />
             <SidebarItem icon={<Clock size={20} />} label="Chat History" active={activeSidebar === 'history'} onClick={() => setActiveSidebar('history')} />
             <SidebarItem icon={<Box size={20} />} label="Resources" active={activeSidebar === 'resources'} onClick={() => setActiveSidebar('resources')} />
             <SidebarItem icon={<Smartphone size={20} />} label="App" active={activeSidebar === 'app'} onClick={() => setActiveSidebar('app')} />
          </div>
        </div>
        
        {/* Footer Icons */}
        <div className="mt-auto p-6 pt-2">
           <div className="flex items-center gap-4 text-gray-500">
              <Youtube size={20} className="hover:text-red-500 cursor-pointer transition" />
              <Twitter size={20} className="hover:text-blue-400 cursor-pointer transition" />
              <Disc size={20} className="hover:text-indigo-400 cursor-pointer transition" />
              <MessageCircle size={20} className="hover:text-green-500 cursor-pointer transition" />
           </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col bg-[#15161e] relative overflow-hidden">
        
        {/* Top Navigation Tabs (Only show for Presentation view to mimic screenshot, or keep consistent) */}
        {activeSidebar === 'presentation' && (
            <header className="px-8 pt-6 pb-2 border-b border-gray-800/50 flex gap-8">
            {['Generate', 'Themes', 'My Presentation'].map((tab) => (
                <button
                key={tab}
                onClick={() => setActiveTab(tab as TopTab)}
                className={`pb-3 text-sm font-semibold transition-all relative ${
                    activeTab === tab ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
                >
                {tab}
                {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full"></div>
                )}
                </button>
            ))}
            <div className="ml-auto flex items-center gap-4 text-sm text-gray-400">
                <span className="hover:text-white cursor-pointer">Share</span>
                <span className="hover:text-white cursor-pointer">+ Pricing</span>
                <button className="bg-white text-black px-4 py-1.5 rounded-full font-bold hover:bg-gray-200 transition">Login</button>
            </div>
            </header>
        )}

        {/* Dynamic Content */}
        {renderMainContent()}

      </main>
    </div>
  );
}