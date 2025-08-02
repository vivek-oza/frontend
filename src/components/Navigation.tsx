import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../lib/theme';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'glass backdrop-blur-md shadow-lg shadow-neon/10'
          : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <div className="w-10 h-10 bg-neon rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">CC</span>
              </div>
              <span className="hidden md:block text-2xl font-bold serif-font italic-modern">
                Creed <span className="text-neon">Creations</span>
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {navigationItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 text-lg font-medium transition-colors duration-200 ${activeSection === item.id ? 'text-neon' : 'text-foreground hover:text-neon'
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-neon"
                      initial={false}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </motion.button>
              ))}

            </div>

            <div className='hidden md:flex items-center space-x-4'>
              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className="p-2 rounded-lg text-foreground hover:text-neon transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
              </motion.button>
              
              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255, 87, 34, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="bg-neon text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-neon/30 hover:shadow-neon/50 transition-all duration-300"
              >
                Let's Talk
              </motion.button>
            </div>
            {/* Mobile Actions */}
            <div className="md:hidden flex items-center space-x-2">
              {/* Mobile Theme Toggle */}

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-foreground hover:text-neon transition-colors"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={{ opacity: 0, x: "100%" }}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          x: isMobileMenuOpen ? "0%" : "100%"
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 right-0 w-full h-full bg-background z-40 md:hidden"
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navigationItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: isMobileMenuOpen ? 1 : 0,
                y: isMobileMenuOpen ? 0 : 20
              }}
              transition={{ delay: index * 0.1 }}
              onClick={() => scrollToSection(item.id)}
              className={`text-2xl font-semibold serif-font ${activeSection === item.id ? 'text-neon' : 'text-foreground'
                }`}
            >
              {item.label}
            </motion.button>
          ))}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isMobileMenuOpen ? 1 : 0,
              y: isMobileMenuOpen ? 0 : 20
            }}
            transition={{ delay: 0.5 }}
            onClick={() => scrollToSection('contact')}
            className="bg-neon text-white px-8 py-4 rounded-full text-xl font-semibold shadow-lg shadow-neon/30"
          >
            Let's Talk
          </motion.button>
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2 rounded-lg text-foreground hover:text-neon transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={30} /> : <Moon size={30} />}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
};

export default Navigation;