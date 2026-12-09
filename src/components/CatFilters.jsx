import './CatFilters.css';

const GOOD_WITH_OPTIONS = [
  { value: 'kids', label: 'Kids' },
  { value: 'dogs', label: 'Dogs' },
  { value: 'cats', label: 'Other cats' },
];

function CatFilters({ filters, onChange, onReset }) {
  function updateField(field, value) {
    onChange({ ...filters, [field]: value });
  }

  function toggleGoodWith(value) {
    const goodWith = filters.goodWith.includes(value)
      ? filters.goodWith.filter((item) => item !== value)
      : [...filters.goodWith, value];
    onChange({ ...filters, goodWith });
  }

  return (
    <form className="cat-filters" role="search" onSubmit={(event) => event.preventDefault()}>
      <h2 className="cat-filters__heading">Find a cat</h2>

      <div className="cat-filters__field">
        <label className="cat-filters__label" htmlFor="cat-search">Search by name or keyword</label>
        <input
          id="cat-search"
          className="cat-filters__input"
          type="search"
          value={filters.search}
          onChange={(event) => updateField('search', event.target.value)}
        />
      </div>

      <div className="cat-filters__field">
        <label className="cat-filters__label" htmlFor="cat-age">Age</label>
        <select
          id="cat-age"
          className="cat-filters__input"
          value={filters.age}
          onChange={(event) => updateField('age', event.target.value)}
        >
          <option value="all">Any age</option>
          <option value="kitten">Kitten (under 1 year)</option>
          <option value="adult">Adult (1–8 years)</option>
          <option value="senior">Senior (9+ years)</option>
        </select>
      </div>

      <div className="cat-filters__field">
        <label className="cat-filters__label" htmlFor="cat-sex">Sex</label>
        <select
          id="cat-sex"
          className="cat-filters__input"
          value={filters.sex}
          onChange={(event) => updateField('sex', event.target.value)}
        >
          <option value="all">Any</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
        </select>
      </div>

      <fieldset className="cat-filters__fieldset">
        <legend className="cat-filters__label">Good with</legend>
        {GOOD_WITH_OPTIONS.map((option) => (
          <div className="cat-filters__check" key={option.value}>
            <input
              id={`good-with-${option.value}`}
              type="checkbox"
              checked={filters.goodWith.includes(option.value)}
              onChange={() => toggleGoodWith(option.value)}
            />
            <label htmlFor={`good-with-${option.value}`}>{option.label}</label>
          </div>
        ))}
      </fieldset>

      <button className="button" type="button" onClick={onReset}>Clear filters</button>
    </form>
  );
}

export default CatFilters;
