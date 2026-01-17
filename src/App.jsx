import Navbar from "./pages/Navbar";
import Hero from "./pages/Hero";
import Stats from "./pages/Stats";
import Feature from "./pages/Features";
import TestimonialSection from "./components/TestimonialSection";
import PricingSection from "./components/PricingSection";
import FaqSection from "./components/FaqSection";
import Footer from "./pages/Footer";
import "./styles/global.css";


function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Stats /> 
        <Feature />
        <TestimonialSection/>
        <PricingSection/>
        <FaqSection/>
      </main>
      <Footer/>
    </>
  );
}

export default App;
