import React from 'react';

export type ThemeId = 
  | 'modern-blue' 
  | 'creative-orange' 
  | 'tech-dark' 
  | 'corporate-green' 
  | 'contrast-yellow'
  | 'tech-curve-blue'
  | 'gradient-purple'
  | 'minimal-red';

export interface SlideContent {
  title: string;
  bulletPoints: string[];
  imagePrompt: string;
  speakerNotes: string;
}

export interface PresentationData {
  topic: string;
  mainTitle: string;
  subTitle: string;
  slides: SlideContent[];
  category?: string;
  createdAt?: string;
  themeId: ThemeId;
}

export interface ProjectCardProps {
  title: string;
  date: string;
  color: string;
  themeId?: ThemeId;
}

export interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}