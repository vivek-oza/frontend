'use client';

import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { ExternalLink, Eye, Heart, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'design', label: 'Graphic Design' },
    { id: 'video', label: 'Video Editing' },
    { id: 'content', label: 'Content Creation' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Brand Identity Redesign',
      category: 'design',
      description: 'Complete visual identity overhaul for a tech startup',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
      tags: ['Branding', 'Logo Design', 'Guidelines'],
      likes: 124,
      views: 2840
    },
    {
      id: 2,
      title: 'Product Launch Video',
      category: 'video',
      description: 'Dynamic promotional video with motion graphics',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop',
      tags: ['Motion Graphics', 'Editing', 'Color Grading'],
      likes: 89,
      views: 1920
    },
    {
      id: 3,
      title: 'Social Media Campaign',
      category: 'content',
      description: 'Engaging content strategy for lifestyle brand',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      tags: ['Social Media', 'Strategy', 'Copywriting'],
      likes: 156,
      views: 3210
    },
    {
      id: 4,
      title: 'E-commerce Website Design',
      category: 'design',
      description: 'Modern, conversion-focused online store design',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      tags: ['Web Design', 'UI/UX', 'E-commerce'],
      likes: 203,
      views: 4560
    },
    {
      id: 5,
      title: 'Corporate Documentary',
      category: 'video',
      description: 'Professional documentary showcasing company culture',
      image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&h=400&fit=crop',
      tags: ['Documentary', 'Interview', 'Storytelling'],
      likes: 67,
      views: 1580
    },
    {
      id: 6,
      title: 'Content Marketing Strategy',
      category: 'content',
      description: 'Comprehensive content plan for B2B company',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      tags: ['Strategy', 'B2B', 'Marketing'],
      likes: 98,
      views: 2340
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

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
    <section ref={sectionRef} id="projects" className="py-24 bg-background">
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
            Featured{' '}
            <span className="text-neon">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            A showcase of our recent work across graphic design, video production, and content creation
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-neon text-white shadow-lg shadow-neon/30'
                  : 'bg-card border-2 border-border/20 hover:border-neon/50 text-foreground'
              }`}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: hoveredProject === project.id ? 1 : 0 
                  }}
                  className="absolute inset-0 bg-black/60 flex items-center justify-center space-x-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-neon/80 transition-colors"
                  >
                    <Eye size={20} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-neon/80 transition-colors"
                  >
                    <ExternalLink size={20} />
                  </motion.button>
                </motion.div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-neon/90 text-white text-sm font-semibold rounded-full backdrop-blur-sm">
                    {filters.find(f => f.id === project.category)?.label.split(' ')[0]}
                  </span>
                </div>

                {/* Stats */}
                <div className="absolute bottom-4 right-4 flex items-center space-x-3">
                  <div className="flex items-center space-x-1 text-white/80">
                    <Heart size={16} />
                    <span className="text-sm">{project.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-white/80">
                    <Eye size={16} />
                    <span className="text-sm">{project.views}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold serif-font mb-2 group-hover:text-neon transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Project Button */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-2 text-neon font-semibold group-hover:underline"
                >
                  <span>View Project</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>

              {/* Hover Border Effect */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: hoveredProject === project.id ? 1 : 0,
                  opacity: hoveredProject === project.id ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 border-2 border-neon/50 rounded-2xl pointer-events-none"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 87, 34, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-neon text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-neon/30 hover:shadow-neon/50 transition-all duration-300 mr-4"
          >
            View All Projects
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-neon text-neon px-8 py-4 rounded-full font-semibold hover:bg-neon hover:text-white transition-all duration-300"
          >
            Start Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;