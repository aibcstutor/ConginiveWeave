import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeatureCards from "@/components/FeatureCards";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="pt-4 px-4">
        <Header />
      </div>

      {/* Hero Section */}
      <div className="px-4">
        <HeroSection />
      </div>

      {/* Feature Cards */}
      <div className="px-4">
        <FeatureCards />
      </div>

      {/* Capabilities Section */}
      <CapabilitiesSection />

      {/* Placeholder for How it Works section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">How it Works</h2>
          <p className="text-lg text-gray-600">Essential building blocks of artificial intelligence (AI) systems</p>
        </div>
      </div>

      {/* Pricing Section */}
      <PricingSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Blog Section */}
      <BlogSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
