import HeroMeta from "./HeroMeta";

const HeroContent = () => {
  return (
    <div className="hero__content">
      <p className="badge">
        <span className="badge__dot" aria-hidden="true"></span>
        New: Weekly UI challenges for students
      </p>

          <h1 className="hero__title">
            Build clean, reusable UI components{" "}
            <span className ="hero__title-accent">fast</span>
          </h1>

      <p className="hero__subtitle">
        A simple landing page template for slicing practice.
        Your task: break this page into small components and reuse them.
      </p>

      <div className="hero__cta">
        <a className="btn btn--primary" href="#features">Explore features</a>
        <a className="btn btn--secondary" href="#faq">How it works</a>
      </div>

      <HeroMeta />
    </div>
  );
};

export default HeroContent;
