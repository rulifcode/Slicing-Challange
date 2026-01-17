// Component card untuk 1 fitur
// Props langsung di-destructuring biar gak perlu props.icon, props.title, dll
const FeatureHead = ({ icon, title, text, link, href }) => {
  return (
    <article className="feature-card">
      {/* Icon fitur */}
      <div className="icon-bubble" aria-hidden="true">
        {icon}
      </div>
      
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__text">{text}</p>
      <a className="feature-card__link" href={href}>
        {link}
      </a>
    </article>
  );
};

export default FeatureHead;
