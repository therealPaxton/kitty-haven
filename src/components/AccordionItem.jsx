function AccordionItem({ item, isOpen, onToggle }) {
  const buttonId = `accordion-button-${item.id}`;
  const panelId = `accordion-panel-${item.id}`;

  return (
    <div className="accordion__item">
      <h3 className="accordion__heading">
        <button
          id={buttonId}
          className="accordion__button"
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>{item.question}</span>
          <span className="accordion__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
        </button>
      </h3>
      <div
        id={panelId}
        className="accordion__panel"
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
      >
        <p>{item.answer}</p>
      </div>
    </div>
  );
}

export default AccordionItem;
