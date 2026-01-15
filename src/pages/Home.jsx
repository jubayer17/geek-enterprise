import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import ProductPreview from '@/components/home/ProductPreview';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import PortfolioPreview from '@/components/home/PortfolioPreview';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <ProductPreview />
      <WhyChooseUs />
      <PortfolioPreview />
      <CTASection />
    </div>
  );
}