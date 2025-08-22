import React from 'react';
import type { PortfolioData } from '../App';
import { GithubIcon, LinkedinIcon, TwitterIcon, ExternalLinkIcon } from 'lucide-react';

interface TemplateProps {
  data: PortfolioData;
}

const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-indigo-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-24">
          <h1 className="text-5xl font-bold mb-6">{data.name}</h1>
          <p className="text-2xl text-indigo-200 mb-8">{data.domain}</p>
          <p className="text-xl max-w-2xl">{data.bio}</p>
          <div className="mt-8 flex space-x-6">
            <a href="#" className="text-white hover:text-indigo-200">
              <GithubIcon className="w-7 h-7" />
            </a>
            <a href="#" className="text-white hover:text-indigo-200">
              <LinkedinIcon className="w-7 h-7" />
            </a>
            <a href="#" className="text-white hover:text-indigo-200">
              <TwitterIcon className="w-7 h-7" />
            </a>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-16">
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8">About Me</h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <p className="text-gray-700 leading-relaxed text-lg">{data.about}</p>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-8">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-800"
                  >
                    View Project
                    <ExternalLinkIcon className="w-4 h-4 ml-2" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ModernTemplate;