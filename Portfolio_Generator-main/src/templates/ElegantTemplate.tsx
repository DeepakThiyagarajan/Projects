import React from 'react';
import type { PortfolioData } from '../App';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon, PhoneIcon, ExternalLinkIcon } from 'lucide-react';

interface TemplateProps {
  data: PortfolioData;
}

const ElegantTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-[300px] bg-[#f2f3f7] p-8 flex flex-col">
        <div className="text-center">
          {data.profilePicture && (
            <div className="w-[150px] h-[150px] mx-auto mb-8">
              <img 
                src={data.profilePicture} 
                alt={data.name} 
                className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
              />
            </div>
          )}
          <h1 className="text-2xl font-bold mb-2">{data.name}</h1>
          <p className="text-gray-600 mb-4">{data.domain}</p>
        </div>

        <nav className="mt-8">
          <ul className="space-y-4 text-center">
            <li>
              <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium uppercase text-sm tracking-wider">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium uppercase text-sm tracking-wider">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium uppercase text-sm tracking-wider">
                Services
              </a>
            </li>
            <li>
              <a href="#skills" className="text-gray-700 hover:text-blue-600 font-medium uppercase text-sm tracking-wider">
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" className="text-gray-700 hover:text-blue-600 font-medium uppercase text-sm tracking-wider">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium uppercase text-sm tracking-wider">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="mt-auto text-center">
          <div className="flex justify-center space-x-4 mb-4">
            {data.linkedin && (
              <a href={data.linkedin} className="text-gray-600 hover:text-blue-600">
                <LinkedinIcon size={20} />
              </a>
            )}
            {data.website && (
              <a href={data.website} className="text-gray-600 hover:text-blue-600">
                <GithubIcon size={20} />
              </a>
            )}
            {data.gmail && (
              <a href={`mailto:${data.gmail}`} className="text-gray-600 hover:text-blue-600">
                <MailIcon size={20} />
              </a>
            )}
          </div>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} All rights reserved</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-[300px]">
        {/* Hero Section */}
        <section id="home" className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center px-20">
          <div className="max-w-3xl">
            <h2 className="text-6xl font-bold text-gray-800 mb-6">
              Hello, I'm {data.name}
            </h2>
            <p className="text-xl text-gray-600 mb-8">{data.bio}</p>
            <a 
              href="#contact"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get in Touch
              <ExternalLinkIcon size={20} className="ml-2" />
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen px-20 py-24">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">About Me</h2>
          <div className="grid grid-cols-2 gap-12">
            {data.profilePicture && (
              <img 
                src={data.profilePicture} 
                alt={data.name} 
                className="w-full h-[400px] object-cover rounded-lg shadow-lg"
              />
            )}
            <div>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">{data.about}</p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Location</h3>
                  <p className="text-gray-600">Remote</p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Email</h3>
                  <p className="text-gray-600">{data.email}</p>
                </div>
                {data.whatsapp && (
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Phone</h3>
                    <p className="text-gray-600">{data.whatsapp}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="min-h-screen bg-gray-50 px-20 py-24">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Skills</h2>
          <div className="grid grid-cols-3 gap-8">
            {data.skills.split(',').map((skill, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-2">{skill.trim()}</h3>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: `${Math.random() * 40 + 60}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen px-20 py-24">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Projects</h2>
          <div className="grid grid-cols-2 gap-8">
            {data.projects.map((project, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <a 
                    href={project.link}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700"
                  >
                    View Project
                    <ExternalLinkIcon size={16} className="ml-2" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen bg-gray-50 px-20 py-24">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Get in Touch</h2>
          <div className="max-w-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Subject</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Message</label>
                <textarea 
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ElegantTemplate;