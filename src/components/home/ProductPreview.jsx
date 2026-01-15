import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowRight, Package, Palette, Truck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import GlassCard from '@/components/ui/GlassCard';

const categories = [
  {
    title: 'Corporate Gifts',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&h=400&fit=crop',
    items: ['Executive Sets', 'Tech Gadgets', 'Premium Stationery', 'Lifestyle Items']
  },
  {
    title: 'Event Supplies',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
    items: ['Stage & Decor', 'Signage', 'Branded Materials', 'Giveaways']
  },
  {
    title: 'Interior Products',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
    items: ['Office Furniture', 'Partitions', 'Lighting', 'Accessories']
  },
  {
    title: 'Apparel',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&h=400&fit=crop',
    items: ['T-Shirts', 'Polo Shirts', 'Jackets', 'Uniforms']
  }
];

export default function ProductPreview() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-sm font-semibold text-violet-600 tracking-wider uppercase mb-4"
            >
              Product Catalog
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            >
              Wholesale Capabilities
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 max-w-xl"
            >
              Thousands of products across categories, ready for bulk orders with custom branding.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 lg:mt-0"
          >
            <Link to={createPageUrl('Products')}>
              <Button className="bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-2xl px-6 shadow-lg">
                Browse All Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Features Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[
            { icon: Package, text: 'MOQ Friendly', desc: 'Flexible minimums' },
            { icon: Palette, text: 'Custom Branding', desc: 'Full customization' },
            { icon: Truck, text: 'Global Delivery', desc: 'Worldwide shipping' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-4 flex items-center space-x-4" hover={false}>
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-violet-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{item.text}</p>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={createPageUrl('Products')}>
                <GlassCard className="overflow-hidden group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">
                      {category.title}
                    </h3>
                  </div>
                  <div className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {category.items.map((item, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-gray-100 rounded-lg text-xs text-gray-600"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}