const TestimonialCard = ({ text, name, role, avatarClass }) => (
  <article className="testimonial">
    <p className="testimonial__text">“{text}”</p>

    <div className="testimonial__meta">
      <span className={`avatar ${avatarClass}`} />
      <div>
        <div className="testimonial__name">{name}</div>
        <div className="testimonial__role">{role}</div>
      </div>
    </div>
  </article>
);

export default TestimonialCard;
