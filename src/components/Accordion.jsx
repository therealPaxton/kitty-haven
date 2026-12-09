import { useState } from 'react';
import './Accordion.css';
import AccordionItem from './AccordionItem.jsx';

function Accordion({ items }) {
  const [openIds, setOpenIds] = useState([]);

  function toggle(id) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((openId) => openId !== id) : [...current, id],
    );
  }

  return (
    <div className="accordion">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}

export default Accordion;
