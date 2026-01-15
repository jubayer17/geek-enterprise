import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import GlassCard from '@/components/ui/GlassCard';

const categoryInfo = {
  'corporate-gifts': { label: 'Corporate Gifts', color: 'from-violet-500 to-blue-600' },
  'events': { label: 'Event Management', color: 'from-orange-500 to-red-500' },
  'interior': { label: 'Interior & Exterior', color: 'from-emerald-500 to-teal-600' },
  'apparel': { label: 'Apparel', color: 'from-indigo-500 to-cyan-500' }
};

const samplePortfolio = [
  { id: '1', title: 'Tech Summit 2024', category: 'events', client: 'Global Tech Corp', description: 'A 3-day international technology summit with 5000+ attendees, featuring keynote speakers, workshops, and networking events.', image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop', year: '2024', featured: true },
  { id: '2', title: 'Corporate HQ Transformation', category: 'interior', client: 'Finance Leaders Inc', description: 'Complete redesign and fit-out of a 50,000 sq ft corporate headquarters, creating collaborative spaces that reflect the brand identity.', image_url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop', year: '2024', featured: true },
  { id: '3', title: 'Executive Gift Program', category: 'corporate-gifts', client: 'Premium Partners', description: 'Annual executive gifting program for 500+ C-suite clients, featuring custom-branded luxury items with personalized packaging.', image_url: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&h=600&fit=crop', year: '2024', featured: true },
  { id: '4', title: 'Uniform Launch - 10,000 Units', category: 'apparel', client: 'National Retail Chain', description: 'Design and manufacturing of corporate uniforms for a national retail chain, including polo shirts, name badges, and accessories.', image_url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=600&fit=crop', year: '2024', featured: true },
  { id: '5', title: 'Product Launch Gala', category: 'events', client: 'Innovation Labs', description: 'Black-tie product launch event for 800 guests, featuring interactive demos, celebrity appearances, and media coverage.', image_url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop', year: '2023', featured: false },
  { id: '6', title: 'Retail Store Fit-out', category: 'interior', client: 'Fashion Forward', description: 'Design and execution of flagship retail store spanning 15,000 sq ft with custom fixtures and lighting.', image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop', year: '2023', featured: false },
  { id: '7', title: 'Holiday Gift Campaign', category: 'corporate-gifts', client: 'Global Services Co', description: 'Festive gift campaign for 2,000 employees and 500 clients, including custom gift boxes and personalized messages.', image_url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&h=600&fit=crop', year: '2023', featured: false },
  { id: '8', title: 'Team Event Merchandise', category: 'apparel', client: 'Sports Events Ltd', description: 'Design and production of 25,000 event t-shirts and merchandise for a major sporting event.', image_url: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&h=600&fit=crop', year: '2023', featured: false }
];

function ProjectModal({ project, onClose }) {
  const catInfo = categoryInfo[project.category] || { label: 'Project', color: 'from-gray-500 to-gray-700' };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative h-64 md:h-auto">
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${catInfo.color} opacity-30`} />
          </div>
          <div className="p-8">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${catInfo.color} text-white mb-4`}>
              {catInfo.label}
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h2>
            <p className="text-gray-500 mb-4">{project.client} · {project.year}</p>
            <p className="text-gray-600 mb-6">{project.description}</p>
            <Button className={`bg-gradient-to-r ${catInfo.color} text-white rounded-xl`}>
              Discuss Similar Project
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const { data: portfolioItems = [] } = useQuery({
    queryKey: ['portfolio'],
    queryFn: () => base44.entities.PortfolioItem.list(),
  });

  const displayItems = portfolioItems.length > 0 ? portfolioItems : samplePortfolio;

  const filteredItems = displayItems.filter(item => 
    activeCategory === 'all' || item.category === activeCategory
  );

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 to-violet-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Explore our enterprise-scale projects delivered across industries.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'corporate-gifts', label: 'Corporate Gifts' },
              { id: 'events', label: 'Events' },
              { id: 'interior', label: 'Interior' },
              { id: 'apparel', label: 'Apparel' }
            ].map((cat) => (
              <Button
                key={cat.id}
                variant={activeCategory === cat.id ? 'default' : 'outline'}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl whitespace-nowrap ${activeCategory === cat.id ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : ''}`}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => {
            const catInfo = categoryInfo[item.category] || { label: 'Project', color: 'from-gray-500 to-gray-700' };
            return (
              <motion.div
                key={item.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard 
                  className="overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedProject(item)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${catInfo.color} text-white mb-2`}>
                        {catInfo.label}
                      </span>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-white/70 text-sm">{item.client}</p>
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-r ${catInfo.color} opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center`}>
                      <span className="text-white font-medium flex items-center">
                        View Project <ArrowRight className="ml-2 w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}