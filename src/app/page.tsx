import { HydrateClient } from "@/trpc/server";
import HeroSection from "./_components/_hero";
import AboutSection from "./_components/_about";
import ServicesSection from "./_components/_services";
import WhyChooseUsSection from "./_components/_why-choose-us";
import Footer from "./_components/_footer";

export default async function Home() {
  return (
    <HydrateClient>
      <main className="flex min-h-screen flex-col">
        {/* Hero Section */}
        <HeroSection />


        {/* About Section */}
        <AboutSection />

        {/* Why Choose Us Section */}
        <WhyChooseUsSection />

        {/* Services Section */}
        <ServicesSection />

        {/* Banner Section */}
        <section className="section-padding bg-gradient-to-r from-blue-600 to-blue-800 text-white" data-testid="stats-section"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid grid-cols-2 md:grid-cols-4 gap-8"><div className="text-center" data-testid="stat-0"><div className="text-4xl md:text-5xl font-bold mb-2">500+</div><div className="text-blue-100 text-lg">Projects Completed</div></div><div className="text-center" data-testid="stat-1"><div className="text-4xl md:text-5xl font-bold mb-2">150+</div><div className="text-blue-100 text-lg">Happy Clients</div></div><div className="text-center" data-testid="stat-2"><div className="text-4xl md:text-5xl font-bold mb-2">15+</div><div className="text-blue-100 text-lg">Years Experience</div></div><div className="text-center" data-testid="stat-3"><div className="text-4xl md:text-5xl font-bold mb-2">99.9%</div><div className="text-blue-100 text-lg">System Uptime</div></div></div></div></section>

        {/* Contact Section */}
        <section className="section-padding bg-white" data-testid="cta-section"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="cta-title">Ready to Transform Your Operations?</h2><p className="text-lg text-gray-600 mb-8">Get in touch with our experts to discuss your specific requirements</p><a className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition-all hover:scale-105" data-testid="cta-button" href="/contact" data-discover="true">Contact Us Today<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-arrow-right ml-2 h-5 w-5" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a></div></section>


        {/* Footer */}
        <Footer />
      </main>
    </HydrateClient>
  );
}
