const HeroVisual = () => {
  return (
    <div className="hero__visual" aria-hidden="true">
      <div className="card-preview">
        <div className="card-preview__top">
          <div className="dot dot--red"></div>
          <div className="dot dot--yellow"></div>
          <div className="dot dot--green"></div>
          <div className="card-preview__title">Dashboard</div>
        </div>

        <div className="card-preview__body">
          <div className="mini-chart"></div>

          <div className="mini-list">
            <div className="mini-list__item">
              <span className="pill pill--success">Active</span>
              <span className="mini-list__text">Components built</span>
              <span className="mini-list__num">18</span>
            </div>

            <div className="mini-list__item">
              <span className="pill pill--info">Draft</span>
              <span className="mini-list__text">In progress</span>
              <span className="mini-list__num">6</span>
            </div>

            <div className="mini-list__item">
              <span className="pill pill--warning">Review</span>
              <span className="mini-list__text">Needs polish</span>
              <span className="mini-list__num">3</span>
            </div>
          </div>

          <div className="mini-cta">
            <button className="btn btn--small btn--primary">Publish</button>
            <button className="btn btn--small btn--ghost">Preview</button>
          </div>
        </div>
      </div>

      <div className="blob blob--1"></div>
      <div className="blob blob--2"></div>
    </div>
  );
};

export default HeroVisual;
