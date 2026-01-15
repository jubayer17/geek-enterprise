import React from 'react';
import { Building2, Sofa, Store, Hotel, Palette, Lightbulb } from 'lucide-react';
import ServiceHero from '@/components/services/ServiceHero';
import ServiceCategories from '@/components/services/ServiceCategories';
import ServiceProcess from '@/components/services/ServiceProcess';
import ServiceCTA from '@/components/services/ServiceCTA';

const categories = [
  {
    icon: Building2,
    title: 'Office Fit-out',
    description: 'Complete workspace transformations that boost productivity and reflect your brand.',
    items: ['Open Plan Offices', 'Executive Suites', 'Meeting Rooms']
  },
  {
    icon: Store,
    title: 'Retail Spaces',
    description: 'Engaging retail environments that enhance customer experience.',
    items: ['Store Design', 'Visual Merchandising', 'Pop-up Shops']
  },
  {
    icon: Hotel,
    title: 'Hospitality Design',
    description: 'Welcoming spaces for hotels, restaurants, and hospitality venues.',
    items: ['Lobby Design', 'Restaurant Interiors', 'Conference Facilities']
  },
  {
    icon: Palette,
    title: 'Exterior Branding',
    description: 'Impactful exterior signage and branding solutions.',
    items: ['Facade Design', 'Signage Systems', 'Wayfinding']
  },
  {
    icon: Sofa,
    title: 'Furniture Solutions',
    description: 'Custom and commercial furniture for complete space solutions.',
    items: ['Workstations', 'Soft Seating', 'Custom Millwork']
  },
  {
    icon: Lightbulb,
    title: 'Lighting Design',
    description: 'Strategic lighting that enhances ambiance and functionality.',
    items: ['Task Lighting', 'Ambient Design', 'Energy Efficient']
  }
];

const process = [
  {
    title: 'Assessment',
    description: 'Evaluate your space, requirements, and brand guidelines.'
  },
  {
    title: 'Design',
    description: 'Create detailed 3D designs and material specifications.'
  },
  {
    title: 'Build',
    description: 'Execute the fit-out with skilled craftsmen and quality materials.'
  },
  {
    title: 'Handover',
    description: 'Final inspection, documentation, and warranty coverage.'
  }
];

export default function Interior() {
  return (
    <div>
      <ServiceHero
        icon={Building2}
        subtitle="Interior & Exterior Solutions"
        title="Transform Spaces Into Brand Experiences"
        description="Comprehensive design and fit-out services that create productive, brand-aligned environments. From concept to completion."
        gradient="from-emerald-500 to-teal-600"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop"
      />
      <ServiceCategories categories={categories} gradient="from-emerald-500 to-teal-600" />
      <ServiceProcess steps={process} gradient="from-emerald-500 to-teal-600" />
      <ServiceCTA 
        gradient="from-emerald-500 to-teal-600"
        title="Transform Your Space"
        description="Let's create a workspace that inspires productivity and reflects your brand."
      />
    </div>
  );
}