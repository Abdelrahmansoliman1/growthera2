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
      <ScrollProgress />
      <Header />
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
      <Footer />
      <BackToTop />
      <MotionManager />
    </div>
  );
}
