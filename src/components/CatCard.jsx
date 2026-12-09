import './CatCard.css';

function CatCard({ cat, onSelect }) {
  return (
    <li className="cat-card">
      <img className="cat-card__image" src={cat.image} alt={cat.alt} width="320" height="240" />
      <div className="cat-card__body">
        <h3 className="cat-card__name">{cat.name}</h3>
        <p className="cat-card__meta">
          {cat.ageText} · {cat.sex === 'female' ? 'Female' : 'Male'}
        </p>
        <p className="cat-card__summary">{cat.summary}</p>
        <button className="button cat-card__button" type="button" onClick={onSelect}>
          More about {cat.name}
        </button>
      </div>
    </li>
  );
}

export default CatCard;
