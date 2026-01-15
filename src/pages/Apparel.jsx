import React from 'react';
import { Shirt, Users, Tag, Printer, Factory, Palette } from 'lucide-react';
import ServiceHero from '@/components/services/ServiceHero';
import ServiceCategories from '@/components/services/ServiceCategories';
import ServiceProcess from '@/components/services/ServiceProcess';
import ServiceCTA from '@/components/services/ServiceCTA';

const categories = [
  {
    icon: Users,
    title: 'Corporate Uniforms',
    description: 'Professional uniforms that enhance team identity and brand consistency.',
    items: ['Office Wear', 'Service Uniforms', 'Safety Apparel']
  },
  {
    icon: Tag,
    title: 'Promotional Apparel',
    description: 'Marketing-ready apparel for campaigns, events, and giveaways.',
    items: ['Event T-Shirts', 'Campaign Wear', 'Giveaway Items']
  },
  {
    icon: Shirt,
    title: 'Event Merchandise',
    description: 'Custom merchandise that creates lasting memories.',
    items: ['Conference Merch', 'Sports Events', 'Festival Wear']
  },
  {
    icon: Printer,
    title: 'Custom Printing',
    description: 'Advanced printing technologies for vibrant, durable designs.',
    items: ['Screen Printing', 'DTG Printing', 'Embroidery']
  },
  {
    icon: Factory,
    title: 'Bulk Manufacturing',
    description: 'Large-scale production with consistent quality control.',
    items: ['10,000+ Units', 'Quality Assurance', 'On-time Delivery']
  },
  {
    icon: Palette,
    title: 'Design Services',
    description: 'In-house design team for custom apparel concepts.',
    items: ['Original Designs', 'Logo Adaptation', 'Color Matching']
  }
];

const process = [
  {
    title: 'Briefing',
    description: 'Understand your apparel needs, quantities, and timeline.'
  },
  {
    title: 'Sampling',
    description: 'Create samples for approval before bulk production.'
  },
  {
    title: 'Production',
    description: 'Manufacture at scale with rigorous quality control.'
  },
  {
    title: 'Delivery',
    description: 'Packaged and delivered on schedule, ready for distribution.'
  }
];

export default function Apparel() {
  return (
    <div>
      <ServiceHero
        icon={Shirt}
        subtitle="Apparel Manufacturing"
        title="Custom Apparel at Enterprise Scale"
        description="High-quality t-shirt manufacturing with custom branding capabilities. From corporate uniforms to promotional merchandise."
        gradient="from-indigo-500 to-cyan-500"
        image="https://images.unsplash.com/photo-1562157873-818bc0726f68?w=1920&h=1080&fit=crop"
      />
      <ServiceCategories categories={categories} gradient="from-indigo-500 to-cyan-500" />
      <ServiceProcess steps={process} gradient="from-indigo-500 to-cyan-500" />
      <ServiceCTA 
        gradient="from-indigo-500 to-cyan-500"
        title="Start Your Apparel Project"
        description="Let's manufacture custom apparel that represents your brand perfectly."
      />
    </div>
  );
}