import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Approach from "./components/Approach.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Industries from "./components/Industries.jsx";
import Clients from "./components/Clients.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";
import MotionManager from "./components/ui/MotionManager.jsx";

export default function App() {
  return (
    <div className="font-body text-white bg-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-era-green focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <Approach />
        <Services />
        <Portfolio />
        <Industries />
        <Clients />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <MotionManager />
    </div>
  );
}
