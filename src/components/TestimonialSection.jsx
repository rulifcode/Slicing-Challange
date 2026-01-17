import TestimonialCard from "./TestimonialCard";

const TestimonialSection = () => {
  return (
    <section className="section section--alt" id="testimonials">
      <div className="container">
        <h2 className="section__title">Loved by learners</h2>
        <p className="section__subtitle">
          Great for practicing props, lists, and layout.
        </p>

        <div className="grid grid--3">
          <TestimonialCard
            text="I finally understood how to split a page into components without overthinking."
            name="Alya"
            role="Frontend student"
            avatarClass="avatar--a"
          />

          <TestimonialCard
            text="The section layout is clean and the cards are perfect for reuse."
            name="Bima"
            role="Bootcamp participant"
            avatarClass="avatar--c"
          />

          <TestimonialCard
            text="Easy to theme. I swapped colors and added dark mode in 10 minutes."
            name="Citra"
            role="Junior developer"
            avatarClass="avatar--e"
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
