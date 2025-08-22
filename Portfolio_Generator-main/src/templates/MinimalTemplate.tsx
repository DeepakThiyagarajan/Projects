import React from 'react';
import type { PortfolioData } from '../App';
import { GithubIcon, LinkedinIcon, TwitterIcon } from 'lucide-react';

interface TemplateProps {
  data: PortfolioData;
}

const MinimalTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-white">
      <header className="max-w-4xl mx-auto py-16 px-4">
        <h1 className="text-4xl font-bold mb-4">{data.name}</h1>
        <p className="text-xl text-gray-600">{data.domain}</p>
        <p className="mt-6 text-lg">{data.bio}</p>
        <div className="mt-6 flex space-x-4">
          <a href="#" className="text-gray-600 hover:text-gray-900">
            <GithubIcon className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900">
            <LinkedinIcon className="w-6 h-6" />
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900">
            <TwitterIcon className="w-6 h-6" />
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-4">
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">About Me</h2>
          <p className="text-gray-700 leading-relaxed">{data.about}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Projects</h2>
          <div className="space-y-12">
            {data.projects.map((project, index) => (
              <div key={index} className="border-b pb-12 last:border-b-0">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  View Project →
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default MinimalTemplate;