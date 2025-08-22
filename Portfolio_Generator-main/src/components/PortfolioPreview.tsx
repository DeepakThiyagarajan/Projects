import React from 'react';
import { Link } from 'react-router-dom';

const templates = [
  {
    logo: "Minimal Portfolio",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "Clean and minimalist design",
    subtext: "Perfect for developers and designers",
  },
  {
    logo: "Modern Portfolio",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "Bold and contemporary layout",
    subtext: "Ideal for creative professionals",
  },
  {
    logo: "Creative Portfolio",
    image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    description: "Unique and eye-catching design",
    subtext: "Stand out from the crowd",
  },
];

export default function PortfolioPreview() {
  return (
    <div id="template" className="bg-black text-white min-h-screen flex items-center justify-center">
      <div className="w-full max-w-7xl px-4">
        <h2 className="text-center text-4xl font-bold mb-16 font-sportyfont">
          <span className="text-blue-500">Templates</span>
          <span className="text-white">/-</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {templates.map((template, index) => (
            <Link
              key={index}
              to="/generator"
              className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-start hover:border-blue-500 border-2 transition-all duration-300 hover:shadow-[0_0_5px_2px_rgba(59,130,246,1),0_0_30px_10px_blue]"
            >
              <div className="text-2xl font-bold mb-4">{template.logo}</div>
              <div className="mb-6 w-full">
                <img
                  src={template.image}
                  alt={template.logo}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
              </div>
              <div className="mb-6">
                <p className="text-lg font-medium">{template.description}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">{template.subtext}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}