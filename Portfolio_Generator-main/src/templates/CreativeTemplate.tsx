import React from 'react';
import type { PortfolioData } from '../App';
import { GithubIcon, LinkedinIcon, TwitterIcon, ArrowRightIcon } from 'lucide-react';

interface TemplateProps {
  data: PortfolioData;
}

const CreativeTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4">
        <header className="py-32">
          <div className="max-w-3xl">
            <h1 className="text-7xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
              {data.name}
            </h1>
            <p className="text-3xl text-gray-400 mb-8">{data.domain}</p>
            <p className="text-xl text-gray-300">{data.bio}</p>
            <div className="mt-12 flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <GithubIcon className="w-8 h-8" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <LinkedinIcon className="w-8 h-8" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <TwitterIcon className="w-8 h-8" />
              </a>
            </div>
          </div>
        </header>

        <main>
          <section className="py-20 border-t border-gray-800">
            <h2 className="text-4xl font-bold mb-12">About Me</h2>
            <div className="max-w-3xl">
              <p className="text-gray-300 text-lg leading-relaxed">{data.about}</p>
            </div>
          </section>

          <section className="py-20 border-t border-gray-800">
            <h2 className="text-4xl font-bold mb-12">Selected Works</h2>
            <div className="space-y-20">
              {data.projects.map((project, index) => (
                <div
                  key={index}
                  className="group hover:bg-gray-900 rounded-2xl p-8 transition-colors duration-300"
                >
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-gray-400 mb-6 max-w-2xl">{project.description}</p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    View Project
                    <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </a>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default CreativeTemplate;