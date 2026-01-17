// Card kecil yang reusable
const PricingCard = ({ title, price, desc, featured, button }) => {
  return (
    <article className={`price-card ${featured ? "price-card--featured" : ""}`}>

      {/* Badge featured */}
      {featured && <div className="price-card__tag">Most popular</div>}

      <h3 className="price-card__title">{title}</h3>
      <p className="price-card__desc">{desc}</p>

      {/* Harga */}
      <div className="price-card__price">
        <span className="price-card__currency">$</span>
        <span className="price-card__amount">{price}</span>
        <span className="price-card__period">/mo</span>
      </div>

      <ul className="list list--compact">
        <li className="list__item"><span className="check">✓</span> Example feature</li>
        <li className="list__item"><span className="check">✓</span> Example feature</li>
        <li className="list__item"><span className="check">✓</span> Example feature</li>
      </ul>

      <a className={`btn btn--full ${featured ? "btn--primary" : "btn--secondary"}`} href="#">
        {button}
      </a>
    </article>
  );
};

export default PricingCard;
