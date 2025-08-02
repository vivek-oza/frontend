import { motion } from 'motion/react';
import { ArrowDown, Sparkles, Zap, Palette } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const HeroSection = () => {

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Geometric Shapes */}


        {/* Gradient Orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-neon/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >


            {/* Main Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-5xl lg:text-7xl font-bold serif-font leading-tight"
              >
                Hi, I am{' '}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-neon italic-modern"
                >
                  Arun Baghel
                </motion.span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-2xl lg:text-3xl text-muted-foreground serif-font italic-modern"
              >
                Multi-disciplinary Creative Designer
              </motion.div>
            </div>

            {/* Tagline */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-xl lg:text-2xl text-foreground/80 border-l-4 border-neon pl-6 italic-modern"
            >
              "We develop visual identity of your business"
            </motion.blockquote>

            {/* Service Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4"
            >
              {[
                { icon: Palette, label: 'Graphic Design' },
                { icon: Zap, label: 'Video Editing' },
                { icon: Sparkles, label: 'Content Creation' }
              ].map((service) => (
                <motion.div
                  key={service.label}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2 shadow-lg"
                >
                  <service.icon size={20} className="text-neon" />
                  <span className="text-sm font-medium">{service.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 87, 34, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-neon text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-neon/30 hover:shadow-neon/50 transition-all duration-300"
              >
                View My Work
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-neon text-neon px-8 py-4 rounded-full font-semibold hover:bg-neon hover:text-white transition-all duration-300"
              >
                Get In Touch
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Floating Elements Around Image */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-8 -left-8 w-16 h-16 bg-neon/20 rounded-full flex items-center justify-center"
              >
                <Palette className="text-neon" size={24} />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-8 -right-8 w-16 h-16 bg-neon/20 rounded-full flex items-center justify-center"
              >
                <Zap className="text-neon" size={24} />
              </motion.div>

              {/* Main Image Container */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="relative w-80 h-80 lg:w-96 lg:h-96"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon/20 to-transparent rounded-full blur-xl" />
                <div className="relative w-full h-full scale-x-[-1] rounded-full overflow-hidden border-4 border-neon/30 shadow-2xl shadow-neon/20">
                  <ImageWithFallback
                    src="https://raw.githubusercontent.com/vivek-oza/image-hosting/refs/heads/main/arun.jpeg"
                    alt="Arun Baghel - Creative Designer"
                    className="w-full h-full object-cover"
                  />
                  {/* <img src="src\assets\arun.jpeg" alt="" /> */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-neon/10" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToAbout}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center space-y-2 text-muted-foreground hover:text-neon transition-colors group"
          >
            <span className="text-sm font-medium">Scroll Down</span>
            <ArrowDown size={20} className="group-hover:animate-bounce" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;