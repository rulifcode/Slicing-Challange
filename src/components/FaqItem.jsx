const FaqItem = ({ question, answer, defaultOpen = false }) => {
  return (
    <details className="faq__item" open={defaultOpen}>
      <summary className="faq__question">{question}</summary>
      <div className="faq__answer">{answer}</div>
    </details>
  );
};

export default FaqItem;
