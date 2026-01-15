import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowRight, Gift, Calendar, Building2, Shirt } from 'lucide-react';
import { Button } from "@/components/ui/button";

const icons = {
  'corporate-gifts': Gift,
  'events': Calendar,
  'interior': Building2,
  'apparel': Shirt
};

export default function MegaMenu({ service, onMouseEnter, onMouseLeave }) {
  const Icon = icons[service.id];
  
  const getPageName = () => {
    switch(service.id) {
      case 'corporate-gifts': return 'CorporateGifts';
      case 'events': return 'Events';
      case 'interior': return 'Interior';
      case 'apparel': return 'Apparel';
      default: return 'Home';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className="absolute left-0 right-0 bg-white/95 backdrop-blur-2xl border-t border-gray-200 shadow-2xl"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Left - Overview */}
          <div className="col-span-4">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 shadow-lg`}>
              <Icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {service.description}
            </p>
            <Link to={createPageUrl(getPageName())}>
              <Button className={`bg-gradient-to-r ${service.color} text-white rounded-xl shadow-lg hover:shadow-xl transition-all`}>
                {service.cta.text}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Center - Categories */}
          <div className="col-span-4">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Categories</h4>
            <div className="space-y-1">
              {service.items.map((item, index) => (
                <Link
                  key={index}
                  to={createPageUrl(getPageName())}
                  className="block px-4 py-2.5 rounded-xl text-gray-700 hover:text-gray-900 hover:bg-white/70 transition-all group"
                >
                  <span className="flex items-center">
                    <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mr-3 opacity-50 group-hover:opacity-100 transition-opacity`} />
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right - Visual Card */}
          <div className="col-span-4">
            <div className={`relative h-full min-h-[200px] rounded-3xl bg-gradient-to-br ${service.color} p-6 overflow-hidden`}>
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10">
                <span className="text-white/80 text-sm font-medium">Featured</span>
                <h4 className="text-white text-lg font-semibold mt-2 mb-3">Bulk Order Specialists</h4>
                <p className="text-white/80 text-sm mb-4">MOQ-friendly pricing with custom branding options for enterprise clients.</p>
                <div className="flex items-center text-white text-sm font-medium">
                  Get Quote <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}