import React, { useState } from 'react';
import { GithubIcon, CodeIcon, BriefcaseIcon, PaintbrushIcon, LayoutIcon } from 'lucide-react';
import PortfolioForm from './PortfolioForm';
import MinimalTemplate from '../templates/MinimalTemplate';
import ModernTemplate from '../templates/ModernTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import ProfessionalTemplate from '../templates/ProfessionalTemplate';
import ElegantTemplate from '../templates/ElegantTemplate';

export type PortfolioData = {
  name: string;
  domain: string;
  bio: string;
  about: string;
  email: string;
  skills: string;
  website: string;
  linkedin: string;
  whatsapp: string;
  gmail: string;
  profilePicture: string;
  projects: Array<{ title: string; description: string; link: string }>;
};

function PortfolioGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);

  const templates = [
    {
      id: 'professional',
      name: 'Professional',
      icon: <CodeIcon className="w-8 h-8 mb-2" />,
      description: 'Modern dark theme with neon accents',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    {
      id: 'elegant',
      name: 'Elegant',
      icon: <LayoutIcon className="w-8 h-8 mb-2" />,
      description: 'Clean and sophisticated design',
      image: 'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    {
      id: 'minimal',
      name: 'Minimal',
      icon: <CodeIcon className="w-8 h-8 mb-2" />,
      description: 'Clean and simple design focused on content',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    {
      id: 'modern',
      name: 'Modern',
      icon: <BriefcaseIcon className="w-8 h-8 mb-2" />,
      description: 'Contemporary layout with bold elements',
      image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
    {
      id: 'creative',
      name: 'Creative',
      icon: <PaintbrushIcon className="w-8 h-8 mb-2" />,
      description: 'Unique design for creative professionals',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
    },
  ];

  const renderSelectedTemplate = () => {
    if (!portfolioData) return null;

    switch (selectedTemplate) {
      case 'professional':
        return <ProfessionalTemplate data={portfolioData} />;
      case 'elegant':
        return <ElegantTemplate data={portfolioData} />;
      case 'minimal':
        return <MinimalTemplate data={portfolioData} />;
      case 'modern':
        return <ModernTemplate data={portfolioData} />;
      case 'creative':
        return <CreativeTemplate data={portfolioData} />;
      default:
        return null;
    }
  };

  if (portfolioData) {
    return renderSelectedTemplate();
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {!selectedTemplate ? (
        <div className="max-w-7xl mx-auto py-12 px-4">
          <h1 className="text-4xl font-bold text-center mb-12">Choose Your Portfolio Template</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className="aspect-w-16 aspect-h-9 mb-4">
                  <img 
                    src={template.image} 
                    alt={template.name}
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                </div>
                <div className="flex justify-center">{template.icon}</div>
                <h2 className="text-xl font-semibold mb-2">{template.name}</h2>
                <p className="text-gray-600">{template.description}</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <PortfolioForm onSubmit={setPortfolioData} />
      )}
    </div>
  );
}

export default PortfolioGenerator;