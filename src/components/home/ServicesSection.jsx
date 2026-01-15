import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Gift, Calendar, Building2, Shirt, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import GlassCard from '@/components/ui/GlassCard';

const services = [
  {
    id: 'corporate-gifts',
    page: 'CorporateGifts',
    icon: Gift,
    title: 'Corporate Gift Management',
    description: 'Premium gifting solutions that strengthen client relationships and boost employee morale. Custom branding, bulk orders, and seasonal campaigns.',
    color: 'from-violet-500 to-blue-600',
    bgColor: 'bg-violet-500/10',
    features: ['Custom Branding', 'Bulk Orders', 'Global Delivery']
  },
  {
    id: 'events',
    page: 'Events',
    icon: Calendar,
    title: 'Event Management',
    description: 'End-to-end event orchestration from conferences to galas. Seamless execution, memorable experiences, enterprise-scale delivery.',
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-500/10',
    features: ['Full Service', 'Any Scale', 'Turnkey Solutions']
  },
  {
    id: 'interior',
    page: 'Interior',
    icon: Building2,
    title: 'Interior & Exterior',
    description: 'Transform workspaces into productive, brand-aligned environments. Office fit-outs, retail design, and exterior branding solutions.',
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-500/10',
    features: ['Design & Build', 'Fit-out', 'Brand Spaces']
  },
  {
    id: 'apparel',
    page: 'Apparel',
    icon: Shirt,
    title: 'T-Shirt Manufacturing',
    description: 'High-quality apparel manufacturing with custom branding. Corporate uniforms, promotional wear, and event merchandise at scale.',
    color: 'from-indigo-500 to-cyan-500',
    bgColor: 'bg-indigo-500/10',
    features: ['Manufacturing', 'Custom Print', 'Bulk Supply']
  }
];

export default function ServicesSection() {
  return (
    <section className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-violet-600 tracking-wider uppercase mb-4"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Four Pillars of Enterprise Excellence
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Comprehensive B2B solutions designed for scale, quality, and impact.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="h-full p-8 group">
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${service.bgColor} bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link to={createPageUrl(service.page)}>
                    <Button 
                      variant="ghost" 
                      className={`w-full justify-between group-hover:bg-gradient-to-r group-hover:${service.color} group-hover:text-white transition-all duration-300 rounded-xl`}
                    >
                      View Service
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}