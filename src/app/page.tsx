// src/app/page.tsx
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ComparisonSection } from '@/components/ComparisonSection';
import { Workflow5Meja } from '@/components/Workflow5Meja';
import { ZScoreSimulator } from '@/components/ZScoreSimulator';
import { RoleMatrix } from '@/components/RoleMatrix';
import { BentoGrid } from '@/components/BentoGrid';
import { ImpactMetrics } from '@/components/ImpactMetrics';
import { FAQSection } from '@/components/FAQSection';
import { ClosingCTA } from '@/components/ClosingCTA';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-slate-900 overflow-x-hidden selection:bg-teal-500/20">
      {/* Floating Header */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Before vs After Comparison */}
      <ComparisonSection />

      {/* 5-Meja Workflow Walkthrough */}
      <Workflow5Meja />

      {/* Live WHO 2006 Z-Score Simulator */}
      <ZScoreSimulator />

      {/* Multi-Role Access Control Matrix */}
      <RoleMatrix />

      {/* Asymmetric Bento Grid Features */}
      <BentoGrid />

      {/* Quantifiable Impact & User Testimonials */}
      <ImpactMetrics />

      {/* Frequently Asked Questions */}
      <FAQSection />

      {/* Closing Call-to-Action & Footer */}
      <ClosingCTA />
    </main>
  );
}
