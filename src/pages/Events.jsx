import React from 'react';
import { Calendar, Presentation, PartyPopper, Users, Trophy, Mic } from 'lucide-react';
import ServiceHero from '@/components/services/ServiceHero';
import ServiceCategories from '@/components/services/ServiceCategories';
import ServiceProcess from '@/components/services/ServiceProcess';
import ServiceCTA from '@/components/services/ServiceCTA';

const categories = [
  {
    icon: Presentation,
    title: 'Corporate Events',
    description: 'Professional events that align with your business objectives and brand.',
    items: ['Annual Meetings', 'Town Halls', 'Board Meetings']
  },
  {
    icon: Mic,
    title: 'Conferences & Summits',
    description: 'Large-scale conferences with seamless logistics and impactful experiences.',
    items: ['Multi-day Events', 'Keynote Management', 'Exhibition Setup']
  },
  {
    icon: PartyPopper,
    title: 'Product Launches',
    description: 'Create buzz and excitement around your new products and services.',
    items: ['Launch Events', 'Press Conferences', 'Demo Days']
  },
  {
    icon: Users,
    title: 'Team Building',
    description: 'Engaging activities that foster collaboration and team spirit.',
    items: ['Outdoor Activities', 'Workshops', 'Retreats']
  },
  {
    icon: Trophy,
    title: 'Awards & Galas',
    description: 'Elegant ceremonies that celebrate achievements and milestones.',
    items: ['Award Ceremonies', 'Black Tie Events', 'Annual Galas']
  },
  {
    icon: Calendar,
    title: 'Virtual & Hybrid',
    description: 'Seamless digital experiences for global and distributed teams.',
    items: ['Live Streaming', 'Virtual Platforms', 'Hybrid Setup']
  }
];

const process = [
  {
    title: 'Discovery',
    description: 'Understand your event goals, audience, and success metrics.'
  },
  {
    title: 'Planning',
    description: 'Detailed event blueprint covering every aspect of execution.'
  },
  {
    title: 'Execution',
    description: 'Flawless on-ground delivery with dedicated event managers.'
  },
  {
    title: 'Analysis',
    description: 'Post-event reporting and insights for continuous improvement.'
  }
];

export default function Events() {
  return (
    <div>
      <ServiceHero
        icon={Calendar}
        subtitle="Event Management"
        title="Creating Memorable Corporate Experiences"
        description="End-to-end event orchestration delivering memorable experiences at enterprise scale. From intimate workshops to grand conferences."
        gradient="from-orange-500 to-red-500"
        image="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=1080&fit=crop"
      />
      <ServiceCategories categories={categories} gradient="from-orange-500 to-red-500" />
      <ServiceProcess steps={process} gradient="from-orange-500 to-red-500" />
      <ServiceCTA 
        gradient="from-orange-500 to-red-500"
        title="Plan Your Next Event"
        description="Let's create an event that achieves your objectives and exceeds expectations."
      />
    </div>
  );
}