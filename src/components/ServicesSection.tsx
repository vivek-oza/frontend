import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Palette, Video, Edit3, ArrowUpRight, Sparkles } from 'lucide-react';

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      id: 1,
      icon: Palette,
      title: 'Graphic Design',
      subtitle: 'Visual Identity & Branding',
      description: 'Creating stunning visual identities that capture your brand essence and communicate your values effectively.',
      features: ['Logo Design', 'Brand Guidelines', 'Print Design', 'Digital Assets'],
      gradient: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-600'
    },
    {
      id: 2,
      icon: Video,
      title: 'Video Editing',
      subtitle: 'Motion & Storytelling',
      description: 'Transforming raw footage into compelling stories that engage, inspire, and drive action for your brand and audience.',
      features: ['Post Production', 'Motion Graphics', 'Color Grading', 'Sound Design'],
      gradient: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-600'
    },
    {
      id: 3,
      icon: Edit3,
      title: 'Content Creation',
      subtitle: 'Strategy & Engagement',
      description: 'Developing engaging content strategies that resonate with your target audience and build meaningful brand connections.',
      features: ['Social Media', 'Blog Content', 'Marketing Copy', 'SEO Content'],
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-600'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-5xl lg:text-6xl font-bold serif-font italic-modern mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.9 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            What We{' '}
            <span className="text-neon">Create</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            From concept to completion, we deliver creative solutions that elevate your brand and engage your audience
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative"
            >
              <motion.div
                whileHover={{ y: -10 }}
                className={`relative bg-card border-2 ${service.borderColor} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Floating Sparkles */}
                <motion.div
                  animate={hoveredCard === service.id ? {
                    opacity: [0, 1, 0],
                    scale: [0.8, 1.2, 0.8],
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-4 right-4"
                >
                  <Sparkles className="text-neon/30" size={20} />
                </motion.div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-20 h-20 rounded-2xl ${service.bgColor} flex items-center justify-center mb-6 group-hover:shadow-lg transition-all duration-300`}
                >
                  <service.icon className={`${service.textColor} group-hover:scale-110 transition-transform`} size={32} />
                </motion.div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold serif-font mb-1 group-hover:text-neon transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium">
                      {service.subtitle}
                    </p>
                  </div>

                  <p className="text-foreground/80 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 pt-4">
                    {service.features.map((feature, idx) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ 
                          opacity: hoveredCard === service.id ? 1 : 0.7, 
                          x: hoveredCard === service.id ? 0 : -20 
                        }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-2 h-2 bg-neon rounded-full" />
                        <span className="text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-6 bg-foreground/5 hover:bg-neon hover:text-white border-2 border-transparent hover:border-neon rounded-xl py-3 px-6 font-semibold transition-all duration-300 flex items-center justify-center space-x-2 group"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight 
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" 
                      size={18} 
                    />
                  </motion.button>
                </div>

                {/* Hover Effect Border */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: hoveredCard === service.id ? 1 : 0,
                    opacity: hoveredCard === service.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 border-2 border-neon/50 rounded-3xl pointer-events-none"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-20"
        >
          <motion.blockquote
            className="text-3xl lg:text-4xl font-bold serif-font italic-modern text-neon mb-8"
            whileHover={{ scale: 1.02 }}
          >
            "We develop visual identity of your brand"
          </motion.blockquote>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center space-x-4 bg-neon/10 backdrop-blur-sm border border-neon/20 rounded-full px-8 py-4"
          >
            <div className="w-12 h-12 bg-neon rounded-full flex items-center justify-center">
              <span className="text-white font-bold">CC</span>
            </div>
            <div className="text-left">
              <div className="font-semibold">Creed Creations</div>
              <div className="text-sm text-muted-foreground">Creative Excellence</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;