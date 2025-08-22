import React from 'react';
import type { PortfolioData } from '../App';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon, PhoneIcon } from 'lucide-react';

interface TemplateProps {
  data: PortfolioData;
}

const ProfessionalTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-[#1f242d] text-white">
      {/* Header */}
      <header className="fixed w-full top-0 left-0 px-8 py-4 bg-[#1f242d] flex justify-between items-center z-50">
        <a href="#" className="text-2xl font-bold">{data.name}</a>
        <nav>
          <ul className="flex space-x-8 text-lg">
            <li><a href="#home" className="hover:text-[#0ef]">Home</a></li>
            <li><a href="#about" className="hover:text-[#0ef]">About</a></li>
            <li><a href="#skills" className="hover:text-[#0ef]">Skills</a></li>
            <li><a href="#projects" className="hover:text-[#0ef]">Projects</a></li>
            <li><a href="#contact" className="hover:text-[#0ef]">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-between px-8 pt-20">
        <div className="max-w-2xl">
          <h3 className="text-3xl mb-4">Hello, It's Me</h3>
          <h1 className="text-6xl font-bold mb-4">{data.name}</h1>
          <h3 className="text-3xl mb-4">And I'm a <span className="text-[#0ef]">{data.domain}</span></h3>
          <p className="text-lg mb-8">{data.bio}</p>
          
          <div className="flex space-x-4 mb-8">
            {data.linkedin && (
              <a href={data.linkedin} className="w-12 h-12 border-2 border-[#0ef] rounded-full flex items-center justify-center hover:bg-[#0ef] hover:text-[#1f242d] transition-colors">
                <LinkedinIcon size={24} />
              </a>
            )}
            {data.website && (
              <a href={data.website} className="w-12 h-12 border-2 border-[#0ef] rounded-full flex items-center justify-center hover:bg-[#0ef] hover:text-[#1f242d] transition-colors">
                <GithubIcon size={24} />
              </a>
            )}
            {data.gmail && (
              <a href={`mailto:${data.gmail}`} className="w-12 h-12 border-2 border-[#0ef] rounded-full flex items-center justify-center hover:bg-[#0ef] hover:text-[#1f242d] transition-colors">
                <MailIcon size={24} />
              </a>
            )}
          </div>

          <a href="#contact" className="inline-block px-8 py-3 bg-[#0ef] text-[#1f242d] font-bold rounded-full hover:shadow-[0_0_1rem_#0ef] transition-shadow">
            Contact Me
          </a>
        </div>

        {data.profilePicture && (
          <div className="relative">
            <img src={data.profilePicture} alt={data.name} className="w-[400px] h-[400px] rounded-full object-cover" />
          </div>
        )}
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">About <span className="text-[#0ef]">Me</span></h2>
        <div className="grid grid-cols-2 gap-16 items-center">
          {data.profilePicture && (
            <img src={data.profilePicture} alt={data.name} className="w-full rounded-lg" />
          )}
          <div>
            <h3 className="text-3xl font-bold mb-4">{data.domain}</h3>
            <p className="text-lg mb-8">{data.about}</p>
            <a href="#contact" className="inline-block px-8 py-3 bg-[#0ef] text-[#1f242d] font-bold rounded-full hover:shadow-[0_0_1rem_#0ef] transition-shadow">
              Read More
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">My <span className="text-[#0ef]">Skills</span></h2>
        <div className="grid grid-cols-3 gap-8">
          {data.skills.split(',').map((skill, index) => (
            <div key={index} className="bg-[#323946] p-8 rounded-lg text-center hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4">{skill.trim()}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Latest <span className="text-[#0ef]">Projects</span></h2>
        <div className="grid grid-cols-3 gap-8">
          {data.projects.map((project, index) => (
            <div key={index} className="bg-[#323946] rounded-lg overflow-hidden group">
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <a href={project.link} className="inline-block text-[#0ef] hover:underline">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Contact <span className="text-[#0ef]">Me</span></h2>
        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div className="flex items-center space-x-4">
              <MailIcon size={24} className="text-[#0ef]" />
              <div>
                <h4 className="text-xl font-bold">Email</h4>
                <p>{data.email}</p>
              </div>
            </div>
            {data.whatsapp && (
              <div className="flex items-center space-x-4">
                <PhoneIcon size={24} className="text-[#0ef]" />
                <div>
                  <h4 className="text-xl font-bold">Phone</h4>
                  <p>{data.whatsapp}</p>
                </div>
              </div>
            )}
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <input type="text" placeholder="Your Name" className="bg-[#323946] p-4 rounded-lg" />
              <input type="email" placeholder="Your Email" className="bg-[#323946] p-4 rounded-lg" />
            </div>
            <input type="text" placeholder="Subject" className="w-full bg-[#323946] p-4 rounded-lg" />
            <textarea rows={6} placeholder="Your Message" className="w-full bg-[#323946] p-4 rounded-lg"></textarea>
            <button type="submit" className="w-full px-8 py-3 bg-[#0ef] text-[#1f242d] font-bold rounded-lg hover:shadow-[0_0_1rem_#0ef] transition-shadow">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#323946] text-center py-8">
        <p className="text-sm">© {new Date().getFullYear()} {data.name}. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ProfessionalTemplate;