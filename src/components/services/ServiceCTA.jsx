import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function ServiceCTA({ gradient, title, description }) {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`relative bg-gradient-to-r ${gradient} rounded-[40px] p-12 md:p-16 text-center overflow-hidden`}
        >
          {/* Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {title || 'Ready to Get Started?'}
            </h2>
            <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
              {description || 'Let\'s discuss your requirements and create a tailored solution for your enterprise.'}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to={createPageUrl('Booking')}>
                <Button size="lg" className="bg-white text-gray-900 hover:bg-white/90 rounded-2xl px-8 shadow-xl">
                  Book a Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to={createPageUrl('Contact')}>
                <Button size="lg" variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 rounded-2xl px-8">
                  <Phone className="mr-2 w-5 h-5" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}