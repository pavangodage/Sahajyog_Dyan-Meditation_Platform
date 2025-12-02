import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import About from "@/components/About";
import Chakras from "@/components/Chakras";
import Benefits from "@/components/Benefits";
import Centers from "@/components/Centers";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";




const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <About />
        <Chakras />
        <Benefits />
        <Centers />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
