const FeatureSplit = () => {
  return (
    <div className="split">
      <div className="split__media" aria-hidden="true">
        <div className="mock">
          <div className="mock__badge">UI Kit</div>
          <div className="mock__title">Component Library</div>

          <div className="mock__row">
            <div className="chip">Button</div>
            <div className="chip">Card</div>
            <div className="chip">Badge</div>
            <div className="chip">Modal</div>
          </div>

          <div className="mock__row">
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
        </div>
      </div>

      <div className="split__content">
        <h3 className="split__title">Recommended slicing approach</h3>

        <ul className="list">
          <li className="list__item"><span className="check">✓</span> Start from layout</li>
          <li className="list__item"><span className="check">✓</span> Extract repeated UI</li>
          <li className="list__item"><span className="check">✓</span> Use props</li>
          <li className="list__item"><span className="check">✓</span> Keep CSS modular</li>
        </ul>

        <div className="split__cta">
          <a className="btn btn--secondary" href="#pricing">View pricing</a>
          <a className="btn btn--ghost" href="#faq">Read FAQ</a>
        </div>
      </div>
    </div>
  );
};

export default FeatureSplit;
