import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { ServicesSection } from "./components/ServicesSection";
import { AboutSection } from "./components/AboutSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { GallerySection } from "./components/GallerySection";
import { AppointmentSection } from "./components/AppointmentSection";
import { ContactAndMapSection } from "./components/ContactAndMapSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { MobileBottomBar } from "./components/MobileBottomBar";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#2D2A26] selection:bg-[#EBDDC8] selection:text-[#382C1E]">
      {/* Sticky Top Header */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <ServicesSection />
        <AboutSection />
        <WhyUsSection />
        <ReviewsSection />
        <GallerySection />
        <AppointmentSection />
        <FaqSection />
        <ContactAndMapSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed CTA Bar for Mobile Devices */}
      <MobileBottomBar />
    </div>
  );
}
