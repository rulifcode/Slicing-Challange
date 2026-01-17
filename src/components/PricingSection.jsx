// Section wrapper untuk Pricing
import PricingCard from "./PricingCard";

const PricingSection = () => {
  return (
    <section className="section" id="pricing">
      <div className="container">

        {/* Judul section */}
        <div className="section__head">
          <h2 className="section__title">Pricing</h2>
          <p className="section__subtitle">
            Three cards with a highlighted plan. Great for component variants.
          </p>
        </div>

        {/* Grid pricing card */}
        <div className="grid grid--3">
          <PricingCard
            title="Starter"
            price="0"
            desc="For beginners who want a clean template."
            button="Choose Starter"
          />

          <PricingCard
            title="Pro"
            price="9"
            desc="For students slicing weekly challenges."
            featured
            button="Choose Pro"
          />

          <PricingCard
            title="Team"
            price="29"
            desc="For group practice and code reviews."
            button="Choose Team"
          />
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
