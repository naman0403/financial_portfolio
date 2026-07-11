import About from "@/components/About";
import Approach from "@/components/Approach";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PersonalMessage from "@/components/PersonalMessage";
import Services from "@/components/Services";
import TrustStats from "@/components/TrustStats";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStats />
        <About />
        <Services />
        <Approach />
        <Experience />
        <PersonalMessage />
        <Contact />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
