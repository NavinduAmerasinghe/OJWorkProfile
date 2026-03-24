import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import JobCategoryGrid from "@/components/JobCategoryGrid";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import CertificatesSection from "@/components/CertificatesSection";
import WhyHireMeSection from "@/components/WhyHireMeSection";
import AvailabilitySection from "@/components/AvailabilitySection";
import LanguagesSection from "@/components/LanguagesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Multi-Role Work Profile | Hospitality, Cleaning, Delivery Jobs | Finland 2025</title>
        <meta
          name="description"
          content="Certified, reliable candidate for hospitality, cleaning, delivery, warehouse, and customer service roles in Finland. Hygieniapassi, barista certified, ready to start immediately."
        />
        <meta
          name="keywords"
          content="hospitality jobs Finland, cleaning jobs, barista, summer jobs 2025, Helsinki, café, restaurant, delivery, warehouse, customer service, hygieniapassi"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navigation />
        <main>
          <HeroSection />
          <JobCategoryGrid />
          <SkillsSection />
          <ExperienceSection />
          <CertificatesSection />
          <WhyHireMeSection />
          <AvailabilitySection />
          <LanguagesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
