import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { PassTypesSection } from '../components/sections/PassTypesSection';
import { GallerySection } from '../components/sections/GallerySection';
import { TimelineSection } from '../components/sections/TimelineSection';
import { RegistrationSection } from '../components/sections/RegistrationSection';
import { VenueSection } from '../components/sections/VenueSection';
import { FAQSection } from '../components/sections/FAQSection';
import { RangoliBanner } from '../components/animations/FilmStripSeparator';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-garba-dark">
      <Navbar />

      <main>
        <HeroSection />
        <RangoliBanner />
        <AboutSection />
        <RangoliBanner label="GET YOUR PASS" />
        <PassTypesSection />
        <RangoliBanner label="MEMORIES" />
        <GallerySection />
        <RangoliBanner label="SCHEDULE" />
        <TimelineSection />
        <RangoliBanner />
        <RegistrationSection />
        <RangoliBanner label="THE VENUE" />
        <VenueSection />
        <RangoliBanner />
        <FAQSection />
        <RangoliBanner label="GARBAVERSE" />
      </main>

      <Footer />
    </div>
  );
};
