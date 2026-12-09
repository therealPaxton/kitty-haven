import { useRef, useState } from 'react';
import './AdoptionTabs.css';

const TABS = [
  {
    id: 'steps',
    label: 'Steps',
    content: (
      <ol className="adoption-tabs__steps">
        <li><strong>Browse our cats</strong> and pick one or two you would like to meet.</li>
        <li><strong>Send an application</strong> using the form on this page.</li>
        <li><strong>Meet your match</strong> at their foster home or at our adoption center.</li>
        <li><strong>Sign the adoption agreement</strong>, pay the fee and take your new friend home.</li>
      </ol>
    ),
  },
  {
    id: 'fees',
    label: 'Fees',
    content: (
      <>
        <table className="adoption-tabs__table">
          <caption>Adoption fees</caption>
          <thead>
            <tr>
              <th scope="col">Cat</th>
              <th scope="col">Fee</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Kitten (under 1 year)</td><td>$150</td></tr>
            <tr><td>Adult (1–8 years)</td><td>$100</td></tr>
            <tr><td>Senior (9+ years)</td><td>$40</td></tr>
            <tr><td>Two cats adopted together</td><td>$175 total</td></tr>
          </tbody>
        </table>
        <p>Every fee covers spay or neuter surgery, vaccines, a microchip and a starter bag of food.</p>
      </>
    ),
  },
  {
    id: 'bring',
    label: 'What to bring',
    content: (
      <ul className="adoption-tabs__list">
        <li>A photo ID with your current address</li>
        <li>A sturdy cat carrier (we can lend one if needed)</li>
        <li>Permission from your landlord if you rent</li>
      </ul>
    ),
  },
];

function AdoptionTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  function selectTab(index) {
    setActiveIndex(index);
    tabRefs.current[index].focus();
  }

  // Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern).
  function handleKeyDown(event) {
    const last = TABS.length - 1;
    if (event.key === 'ArrowRight') {
      selectTab(activeIndex === last ? 0 : activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      selectTab(activeIndex === 0 ? last : activeIndex - 1);
    } else if (event.key === 'Home') {
      selectTab(0);
    } else if (event.key === 'End') {
      selectTab(last);
    } else {
      return;
    }
    event.preventDefault();
  }

  const activeTab = TABS[activeIndex];

  return (
    <section className="adoption-tabs" aria-labelledby="adoption-tabs-heading">
      <h2 id="adoption-tabs-heading">How adoption works</h2>
      <div className="adoption-tabs__tablist" role="tablist" aria-labelledby="adoption-tabs-heading">
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            id={`tab-${tab.id}`}
            className="adoption-tabs__tab"
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`panel-${tab.id}`}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={handleKeyDown}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        id={`panel-${activeTab.id}`}
        className="adoption-tabs__panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab.id}`}
        tabIndex="0"
      >
        {activeTab.content}
      </div>
    </section>
  );
}

export default AdoptionTabs;
