import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, Palette, Truck, HeadphonesIcon, Shield } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const reasons = [
  {
    icon: Users,
    title: 'One Vendor, Multiple Solutions',
    description: 'Streamline procurement with a single trusted partner for all your enterprise needs.'
  },
  {
    icon: Truck,
    title: 'Bulk & Wholesale Expertise',
    description: 'MOQ-friendly pricing and logistics optimized for large-scale orders.'
  },
  {
    icon: Palette,
    title: 'Custom Branding & Manufacturing',
    description: 'Full customization capabilities from design to production.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Dedicated Project Coordination',
    description: 'Personal account managers ensuring seamless execution every time.'
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Quality',
    description: 'Rigorous quality control and compliance standards for peace of mind.'
  },
  {
    icon: CheckCircle2,
    title: 'Scalable Execution',
    description: 'Infrastructure built to handle projects of any size, anywhere.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-violet-950" />
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-violet-400 tracking-wider uppercase mb-4"
          >
            Why Nexus
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Built for Enterprise Scale
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            The infrastructure, expertise, and commitment to deliver excellence at any scale.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 h-full group">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <reason.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{reason.title}</h3>
                <p className="text-gray-400">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}