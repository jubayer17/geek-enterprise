import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from 'framer-motion';
import MegaMenu from './MegaMenu';

const services = [
  {
    id: 'corporate-gifts',
    title: 'Gifts',
    color: 'from-violet-500 to-blue-600',
    items: [
      { name: 'Executive Gifts', href: '/services/corporate-gifts#executive' },
      { name: 'Employee Recognition', href: '/services/corporate-gifts#employee' },
      { name: 'Client Appreciation', href: '/services/corporate-gifts#client' },
      { name: 'Seasonal Campaigns', href: '/services/corporate-gifts#seasonal' },
      { name: 'Custom Branding', href: '/services/corporate-gifts#branding' },
    ],
    description: 'Premium corporate gifting solutions that strengthen relationships and elevate your brand presence.',
    cta: { text: 'Explore Corporate Gifts', href: '/services/corporate-gifts' }
  },
  {
    id: 'events',
    title: 'Events',
    color: 'from-orange-500 to-red-500',
    items: [
      { name: 'Corporate Events', href: '/services/events#corporate' },
      { name: 'Conferences & Summits', href: '/services/events#conferences' },
      { name: 'Product Launches', href: '/services/events#launches' },
      { name: 'Team Building', href: '/services/events#team' },
      { name: 'Awards & Galas', href: '/services/events#awards' },
    ],
    description: 'End-to-end event orchestration delivering memorable experiences at enterprise scale.',
    cta: { text: 'Explore Events', href: '/services/events' }
  },
  {
    id: 'interior',
    title: 'Interior',
    color: 'from-emerald-500 to-teal-600',
    items: [
      { name: 'Office Fit-out', href: '/services/interior#office' },
      { name: 'Retail Spaces', href: '/services/interior#retail' },
      { name: 'Hospitality Design', href: '/services/interior#hospitality' },
      { name: 'Exterior Branding', href: '/services/interior#exterior' },
      { name: 'Furniture Solutions', href: '/services/interior#furniture' },
    ],
    description: 'Transform workspaces into productive, brand-aligned environments that inspire.',
    cta: { text: 'Explore Interior Solutions', href: '/services/interior' }
  },
  {
    id: 'apparel',
    title: 'Manufacturing',
    color: 'from-indigo-500 to-cyan-500',
    items: [
      { name: 'Corporate Uniforms', href: '/services/apparel#uniforms' },
      { name: 'Promotional Apparel', href: '/services/apparel#promo' },
      { name: 'Event Merchandise', href: '/services/apparel#merch' },
      { name: 'Custom Printing', href: '/services/apparel#printing' },
      { name: 'Bulk Manufacturing', href: '/services/apparel#bulk' },
    ],
    description: 'High-quality apparel manufacturing with custom branding for enterprises.',
    cta: { text: 'Explore Apparel', href: '/services/apparel' }
  }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-white/70 backdrop-blur-2xl shadow-lg border-b border-white/20' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-semibold text-gray-900">Nexus</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(service.id)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <button className="flex items-center space-x-1 px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors rounded-xl hover:bg-white/50">
                    <span className="text-sm font-medium">{service.title}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeMenu === service.id ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              ))}
              
              <Link to={createPageUrl('Products')} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 rounded-xl hover:bg-white/50 transition-colors">
                Products
              </Link>
              <Link to={createPageUrl('Portfolio')} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 rounded-xl hover:bg-white/50 transition-colors">
                Portfolio
              </Link>
              <Link to={createPageUrl('About')} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 rounded-xl hover:bg-white/50 transition-colors">
                About
              </Link>
              <Link to={createPageUrl('Contact')} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 rounded-xl hover:bg-white/50 transition-colors">
                Contact
              </Link>
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link to={createPageUrl('Booking')}>
                <Button className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white rounded-2xl px-6 shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30">
                  Book a Call
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-xl hover:bg-white/50 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {activeMenu && (
            <MegaMenu 
              service={services.find(s => s.id === activeMenu)} 
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            />
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="absolute right-0 top-0 bottom-0 w-full sm:w-80 bg-white/95 backdrop-blur-2xl shadow-2xl p-6 pt-24 overflow-y-auto"
            >
              <div className="space-y-2">
                {services.map((service) => (
                  <Link
                    key={service.id}
                    to={createPageUrl(service.id === 'corporate-gifts' ? 'CorporateGifts' : service.id === 'events' ? 'Events' : service.id === 'interior' ? 'Interior' : 'Apparel')}
                    className="block px-4 py-3 rounded-2xl hover:bg-gray-100 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="font-medium text-gray-900">{service.title}</span>
                  </Link>
                ))}
                <div className="border-t border-gray-200 my-4" />
                <Link to={createPageUrl('Products')} className="block px-4 py-3 rounded-2xl hover:bg-gray-100 transition-colors" onClick={() => setMobileOpen(false)}>
                  Products
                </Link>
                <Link to={createPageUrl('Portfolio')} className="block px-4 py-3 rounded-2xl hover:bg-gray-100 transition-colors" onClick={() => setMobileOpen(false)}>
                  Portfolio
                </Link>
                <Link to={createPageUrl('About')} className="block px-4 py-3 rounded-2xl hover:bg-gray-100 transition-colors" onClick={() => setMobileOpen(false)}>
                  About
                </Link>
                <Link to={createPageUrl('Contact')} className="block px-4 py-3 rounded-2xl hover:bg-gray-100 transition-colors" onClick={() => setMobileOpen(false)}>
                  Contact
                </Link>
                <div className="pt-4">
                  <Link to={createPageUrl('Booking')} onClick={() => setMobileOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-2xl py-6">
                      Book a Call
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}