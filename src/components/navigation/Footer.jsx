import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="relative bg-gray-950 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to={createPageUrl('Home')} className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <div>
                <span className="text-2xl font-semibold">Nexus</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Your trusted partner for corporate gifting, events, workspace transformation, and apparel manufacturing at scale.
            </p>
            <div className="flex space-x-3">
              {[Linkedin, Twitter, Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5 text-gray-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">Services</h4>
            <ul className="space-y-3">
              <li><Link to={createPageUrl('CorporateGifts')} className="text-gray-400 hover:text-white transition-colors text-sm">Corporate Gifts</Link></li>
              <li><Link to={createPageUrl('Events')} className="text-gray-400 hover:text-white transition-colors text-sm">Event Management</Link></li>
              <li><Link to={createPageUrl('Interior')} className="text-gray-400 hover:text-white transition-colors text-sm">Interior & Exterior</Link></li>
              <li><Link to={createPageUrl('Apparel')} className="text-gray-400 hover:text-white transition-colors text-sm">T-Shirt Manufacturing</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link to={createPageUrl('About')} className="text-gray-400 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link to={createPageUrl('Portfolio')} className="text-gray-400 hover:text-white transition-colors text-sm">Portfolio</Link></li>
              <li><Link to={createPageUrl('Products')} className="text-gray-400 hover:text-white transition-colors text-sm">Products</Link></li>
              <li><Link to={createPageUrl('Contact')} className="text-gray-400 hover:text-white transition-colors text-sm">Contact</Link></li>
              <li><Link to={createPageUrl('Booking')} className="text-gray-400 hover:text-white transition-colors text-sm">Book a Call</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-violet-400 mt-0.5" />
                <span className="text-gray-400 text-sm">hello@nexus.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-violet-400 mt-0.5" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-violet-400 mt-0.5" />
                <span className="text-gray-400 text-sm">123 Business District<br />New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Nexus Enterprise Solutions. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}