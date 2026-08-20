import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';
import HeroSection from './components/HeroSection';
import SmartRequestSection from './components/SmartRequestSection';
import ServicesSection from './components/ServicesSection';
import FeaturedSaathis from './components/FeaturedSaathis';
import FamilySaathSection from './components/FamilySaathSection';
import HowItWorksSection from './components/HowItWorksSection';
import SafetySection from './components/SafetySection';
import TestimonialsSection from './components/TestimonialsSection';
import BecomeSaathiCTA from './components/BecomeSaathiCTA';
import FinalCTA from './components/FinalCTA';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <SmartRequestSection />
        <ServicesSection />
        <FeaturedSaathis />
        <FamilySaathSection />
        <HowItWorksSection />
        <SafetySection />
        <TestimonialsSection />
        <BecomeSaathiCTA />
        <FinalCTA />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}