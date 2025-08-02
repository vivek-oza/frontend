

import { useEffect } from 'react';
import { ThemeProvider } from './lib/theme';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import CreativeProcess from './components/CreativeProcess';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  useEffect(() => {
    // Add smooth scrolling behavior
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(target.getAttribute('href')!);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero Section */}
        <HeroSection />

        {/* About/Services Section */}
        <div id="about">
          <ServicesSection />
        </div>

        {/* Creative Process */}
        <CreativeProcess />

        {/* Projects Portfolio */}
        <ProjectsSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-neon rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">CC</span>
                </div>
                <span className="text-2xl font-bold serif-font italic-modern">
                  Creed <span className="text-neon">Creations</span>
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                We develop visual identity of your business through creative design,
                compelling video content, and strategic communication.
              </p>
              <div className="flex space-x-4">
                {['LinkedIn', 'Instagram', 'Behance', 'Dribbble'].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="w-10 h-10 bg-gray-800 hover:bg-neon rounded-lg flex items-center justify-center transition-colors"
                  >
                    <span className="text-sm font-semibold">{platform[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold serif-font mb-4">Services</h4>
              <ul className="space-y-2">
                {['Graphic Design', 'Video Editing', 'Content Creation', 'Brand Identity', 'Motion Graphics'].map((service) => (
                  <li key={service}>
                    <a href="#" className="text-gray-400 hover:text-neon transition-colors">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold serif-font mb-4">Get in Touch</h4>
              <div className="space-y-3">
                <p className="text-gray-400">hello@creedcreations.com</p>
                <p className="text-gray-400">+91 98765 43210</p>
                <p className="text-gray-400">Mumbai, India</p>
              </div>
              <button className="mt-6 bg-neon text-white px-6 py-3 rounded-full font-semibold hover:bg-neon/90 transition-colors">
                Start Your Project
              </button>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Creed Creations. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-neon text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-neon text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </ThemeProvider>
  );
}