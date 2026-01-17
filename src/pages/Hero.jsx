import HeroContent from "../components/HeroContent";
import HeroVisual from "../components/HeroVisual";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <HeroContent />
        <HeroVisual />
      </div>
    </section>
  );
};

export default Hero;
