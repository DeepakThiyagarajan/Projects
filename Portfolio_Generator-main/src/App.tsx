import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import PortfolioGenerator from './components/PortfolioGenerator';
import { colorThemes } from './types/theme';
 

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
  colorTheme: keyof typeof colorThemes;
  projects: Array<{ title: string; description: string; link: string }>;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
       
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                {/* <PortfolioPreview /> */}
              </>
            }
          />
          <Route path="/generator" element={<PortfolioGenerator />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
