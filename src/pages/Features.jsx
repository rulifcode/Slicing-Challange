import SectionHead from "../components/SectionHead";
import FeatureCard from "../components/FeatureCard";
import FeatureSplit from "../components/FeatureSplit";

const Features = () => {
  return (
    <section className="section" id="features">
      <div className="container">

        <SectionHead
          title="Features made for slicing practice"
          subtitle="Each block is designed to become a small component."
        />

        <div className="grid grid--3">
          <FeatureCard
            icon="⚡"
            title="Clean spacing"
            text="Consistent paddings and gaps so your components look aligned."
            link="Learn more"
            href="#pricing"
          />

          <FeatureCard
            icon="🧩"
            title="Reusable cards"
            text="Card patterns you can reuse for products, posts, or services."
            link="See examples"
            href="#testimonials"
          />

          <FeatureCard
            icon="🎯"
            title="Simple colors"
            text="Neutral base with one accent color, easy to theme later."
            link="How to slice"
            href="#faq"
          />
        </div>

        <FeatureSplit />

      </div>
    </section>
  );
};

export default Features;
