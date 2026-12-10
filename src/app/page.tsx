import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Club from "@/components/Club";
import Memberships from "@/components/Memberships";
import Benefits from "@/components/Benefits";
import Classes from "@/components/Classes";
import Coaches from "@/components/Coaches";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[var(--bone)] focus:p-3 focus:text-[var(--ink)]">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Club />
        <Memberships />
        <Benefits />
        <Classes />
        <Coaches />
        <About />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
