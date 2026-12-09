import './HomePage.css';
import hero from '../assets/hero.svg';

function HomePage() {
  return (
    <div className="home-page">
      <section className="home-page__hero">
        <div className="home-page__hero-text">
          <p className="home-page__eyebrow">Portland&apos;s little cat rescue</p>
          <h1>Every cat deserves a warm place to land.</h1>
          <p className="home-page__lead">
            Whisker Haven rescues, cares for and rehomes cats of every age. Our cats live in
            volunteer foster homes, so we know their personalities well and can help you find
            your perfect match.
          </p>
          <a className="button button--cta" href="#cats">Meet our cats</a>
        </div>
        <img
          className="home-page__hero-image"
          src={hero}
          alt="Illustration of an orange cat and a black cat sitting together inside a house with a heart above them"
          width="480"
          height="360"
        />
      </section>

      <section className="home-page__features" aria-labelledby="why-heading">
        <h2 id="why-heading">Why adopt from Whisker Haven?</h2>
        <ul className="home-page__feature-list">
          <li className="home-page__feature">
            <h3>Known personalities</h3>
            <p>Every cat lives with a foster family first, so we can tell you how they really behave at home.</p>
          </li>
          <li className="home-page__feature">
            <h3>Vet care included</h3>
            <p>All cats are spayed or neutered, vaccinated and microchipped before they go home.</p>
          </li>
          <li className="home-page__feature">
            <h3>Support after adoption</h3>
            <p>Our volunteers answer questions for as long as you need, from litter boxes to picky eating.</p>
          </li>
        </ul>
      </section>

      <section className="home-page__stats" aria-labelledby="stats-heading">
        <h2 id="stats-heading">Our year so far</h2>
        <dl className="home-page__stat-list">
          <div className="home-page__stat">
            <dt>Cats adopted</dt>
            <dd>142</dd>
          </div>
          <div className="home-page__stat">
            <dt>Foster homes</dt>
            <dd>37</dd>
          </div>
          <div className="home-page__stat">
            <dt>Volunteer hours</dt>
            <dd>5,800</dd>
          </div>
        </dl>
        <p className="home-page__stats-note">
          Want to know how the adoption process works? <a href="#adopt">Read our adoption guide</a> or{' '}
          <a href="#about">learn more about our team</a>.
        </p>
      </section>
    </div>
  );
}

export default HomePage;
