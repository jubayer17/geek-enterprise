import React from 'react';
import { Gift, Award, Users, Sparkles, Calendar, Package } from 'lucide-react';
import ServiceHero from '@/components/services/ServiceHero';
import ServiceCategories from '@/components/services/ServiceCategories';
import ServiceProcess from '@/components/services/ServiceProcess';
import ServiceCTA from '@/components/services/ServiceCTA';

const categories = [
  {
    icon: Award,
    title: 'Executive Gifts',
    description: 'Premium gifts for C-suite executives and VIP clients that leave lasting impressions.',
    items: ['Luxury Leather Goods', 'Designer Accessories', 'Premium Tech']
  },
  {
    icon: Users,
    title: 'Employee Recognition',
    description: 'Reward and motivate your team with thoughtful recognition programs.',
    items: ['Service Awards', 'Performance Gifts', 'Milestone Celebrations']
  },
  {
    icon: Sparkles,
    title: 'Client Appreciation',
    description: 'Strengthen relationships with memorable gifts for valued clients.',
    items: ['Thank You Packages', 'Holiday Collections', 'Welcome Kits']
  },
  {
    icon: Calendar,
    title: 'Seasonal Campaigns',
    description: 'Curated collections for holidays, festivals, and special occasions.',
    items: ['Diwali Gifts', 'Christmas Collections', 'New Year Packages']
  },
  {
    icon: Package,
    title: 'Bulk Orders',
    description: 'Large-scale gift solutions with consistent quality and branding.',
    items: ['MOQ from 50 units', 'Custom Packaging', 'Warehousing']
  },
  {
    icon: Gift,
    title: 'Custom Branding',
    description: 'Full customization options to align gifts with your brand identity.',
    items: ['Logo Printing', 'Custom Colors', 'Bespoke Design']
  }
];

const process = [
  {
    title: 'Consultation',
    description: 'Understand your gifting needs, budget, and brand guidelines.'
  },
  {
    title: 'Curation',
    description: 'Curate a selection of products tailored to your requirements.'
  },
  {
    title: 'Customization',
    description: 'Add your branding, custom packaging, and personal touches.'
  },
  {
    title: 'Delivery',
    description: 'Seamless logistics with tracking and on-time delivery.'
  }
];

export default function CorporateGifts() {
  return (
    <div>
      <ServiceHero
        icon={Gift}
        subtitle="Corporate Gifting Solutions"
        title="Elevate Your Corporate Relationships"
        description="Premium gifting solutions that strengthen client relationships, boost employee morale, and enhance your brand presence. From executive sets to bulk campaigns."
        gradient="from-violet-600 to-blue-600"
        image="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=1920&h=1080&fit=crop"
      />
      <ServiceCategories categories={categories} gradient="from-violet-500 to-blue-600" />
      <ServiceProcess steps={process} gradient="from-violet-500 to-blue-600" />
      <ServiceCTA 
        gradient="from-violet-600 to-blue-600"
        title="Start Your Gifting Program"
        description="Let's create a corporate gifting strategy that aligns with your brand and budget."
      />
    </div>
  );
}