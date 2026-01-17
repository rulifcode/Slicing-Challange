const HeroMeta = () => {
  return (
    <div className="hero__meta">
      <div className="avatar-row" aria-label="Happy learners">
        <span className="avatar avatar--a"></span>
        <span className="avatar avatar--b"></span>
        <span className="avatar avatar--c"></span>
        <span className="avatar avatar--d"></span>
        <span className="avatar avatar--e"></span>
        <span className="avatar-row__text">
          Trusted by 2,400+ learners
        </span>
      </div>
      <div className="rating">
        <span className="rating__stars" aria-hidden="true">★★★★★</span>
        <span className="rating__text">4.9/5 average rating</span>
      </div>
    </div>
  );
};

export default HeroMeta;
