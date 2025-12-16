import { PresentationData } from '../types';

export const MOCK_TEMPLATES: PresentationData[] = [
  {
    topic: "Aesthetics",
    mainTitle: "Gradient Aesthetic Ideas",
    subTitle: "Modern visual trends",
    category: "Culture&Arts",
    createdAt: "Style Template",
    themeId: 'modern-blue',
    slides: [
      {
        title: "Visual Harmony",
        bulletPoints: ["Color theory application.", "Smooth transitions.", "Modern gradients."],
        speakerNotes: "Focus on visual flow.",
        imagePrompt: "Abstract gradient background blue purple"
      }
    ]
  },
  {
    topic: "Work Environment",
    mainTitle: "MA P AI WorkHub",
    subTitle: "Future of work",
    category: "Business&Finance",
    createdAt: "Style Template",
    themeId: 'corporate-green',
    slides: [
      {
        title: "Remote Collaboration",
        bulletPoints: ["Tools for digital nomads.", "Async communication.", "Productivity hacks."],
        speakerNotes: "Remote work is here to stay.",
        imagePrompt: "Modern office abstract illustration"
      }
    ]
  },
  {
    topic: "Travel",
    mainTitle: "Freedom in Motion",
    subTitle: "Travel & Lifestyle",
    category: "Culture&Arts",
    createdAt: "Style Template",
    themeId: 'creative-orange',
    slides: [
      {
        title: "Explore the World",
        bulletPoints: ["Top destinations 2025.", "Budget travel tips.", "Cultural immersion."],
        speakerNotes: "Adventure awaits.",
        imagePrompt: "Travel photography collage"
      }
    ]
  },
  {
    topic: "Corporate",
    mainTitle: "Creative Business Deck",
    subTitle: "Pitch Perfect",
    category: "Business&Finance",
    createdAt: "Style Template",
    themeId: 'modern-blue',
    slides: [
      {
        title: "Market Opportunity",
        bulletPoints: ["Total addressable market.", "Growth trajectory.", "Revenue models."],
        speakerNotes: "The numbers look promising.",
        imagePrompt: "Business growth charts 3d"
      }
    ]
  },
  {
    topic: "Education",
    mainTitle: "Learning Pathways",
    subTitle: "EdTech Trends",
    category: "Education",
    createdAt: "Style Template",
    themeId: 'contrast-yellow',
    slides: [
      {
        title: "Digital Classrooms",
        bulletPoints: ["Hybrid learning models.", "AI in education.", "Student engagement."],
        speakerNotes: "Education is evolving rapidly.",
        imagePrompt: "Classroom of the future"
      }
    ]
  },
  {
    topic: "Marketing",
    mainTitle: "Brand Strategy 2025",
    subTitle: "Viral Growth",
    category: "Marketing",
    createdAt: "Style Template",
    themeId: 'creative-orange',
    slides: [
      {
        title: "Social Media Trends",
        bulletPoints: ["Short-form video dominance.", "Influencer partnerships.", "Authenticity."],
        speakerNotes: "Content is king.",
        imagePrompt: "Social media icons 3d render"
      }
    ]
  }
];

export const BLANK_TEMPLATE: PresentationData = {
    topic: "Untitled Project",
    mainTitle: "New Presentation",
    subTitle: "Subtitle goes here",
    category: "General",
    createdAt: "Just now",
    themeId: 'modern-blue',
    slides: [
        {
            title: "Introduction",
            bulletPoints: ["Click to edit this point", "Add your content here", "Customize the design"],
            speakerNotes: "Add your notes here.",
            imagePrompt: "Abstract background"
        }
    ]
};