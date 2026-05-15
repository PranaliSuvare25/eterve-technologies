import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { useState } from "react";

import BackToTop from "@/components/BackToTop";
import CustomCursor from "@/components/animations/CustomCursor";
import LoadingScreen from "@/components/animations/LoadingScreen";
import ScrollProgress from "@/components/animations/ScrollProgress";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import FAQSection from "@/components/sections/FAQSection";
import HeroSection from "@/components/sections/HeroSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TechnologiesSection from "@/components/sections/TechnologiesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";

const queryClient = new QueryClient();

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <LoadingScreen onComplete={() => setLoaded(true)} />
        <CustomCursor />
        {loaded && (
          <>
            <ScrollProgress />
            <Navbar />
            <main>
              <HeroSection />
              <AboutSection />
              <ServicesSection />
              <TechnologiesSection />
              <PortfolioSection />
              <WhyChooseUsSection />
              <TestimonialsSection />
              <ProcessSection />
              <FAQSection />
              <ContactSection />
            </main>
            <Footer />
            <BackToTop />
          </>
        )}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
