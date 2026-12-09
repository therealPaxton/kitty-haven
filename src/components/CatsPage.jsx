import { useState } from 'react';
import './CatsPage.css';
import cats from '../data/cats.js';
import CatFilters from './CatFilters.jsx';
import CatCard from './CatCard.jsx';
import CatDialog from './CatDialog.jsx';

const EMPTY_FILTERS = { search: '', age: 'all', sex: 'all', goodWith: [] };

function matchesFilters(cat, filters) {
  const search = filters.search.trim().toLowerCase();
  const matchesSearch =
    !search ||
    cat.name.toLowerCase().includes(search) ||
    cat.summary.toLowerCase().includes(search);
  const matchesAge = filters.age === 'all' || cat.age === filters.age;
  const matchesSex = filters.sex === 'all' || cat.sex === filters.sex;
  const matchesGoodWith = filters.goodWith.every((item) => cat.goodWith.includes(item));
  return matchesSearch && matchesAge && matchesSex && matchesGoodWith;
}

function CatsPage({ onApply }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [selectedCat, setSelectedCat] = useState(null);

  const visibleCats = cats.filter((cat) => matchesFilters(cat, filters));

  return (
    <div className="cats-page">
      <h1>Our cats</h1>
      <p className="page__intro">
        These cats are living with foster families and are ready for adoption. Search by name or
        use the filters to find cats that fit your home.
      </p>

      <div className="cats-page__layout">
        <CatFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(EMPTY_FILTERS)}
        />

        <section className="cats-page__results" aria-labelledby="results-heading">
          <h2 id="results-heading" className="cats-page__results-heading">Available cats</h2>
          <p className="cats-page__count" role="status">
            Showing {visibleCats.length} of {cats.length} cats
          </p>
          {visibleCats.length > 0 ? (
            <ul className="cats-page__grid">
              {visibleCats.map((cat) => (
                <CatCard key={cat.id} cat={cat} onSelect={() => setSelectedCat(cat)} />
              ))}
            </ul>
          ) : (
            <p className="cats-page__empty">
              No cats match those choices right now. Try removing a filter or clearing your search.
            </p>
          )}
        </section>
      </div>

      <CatDialog cat={selectedCat} onClose={() => setSelectedCat(null)} onApply={onApply} />
    </div>
  );
}

export default CatsPage;
