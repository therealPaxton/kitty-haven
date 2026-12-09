import './AboutPage.css';
import Accordion from './Accordion.jsx';

const FAQS = [
  {
    id: 'foster',
    question: 'How do I become a foster volunteer?',
    answer: 'Send us an email at foster@whiskerhaven.example. We provide food, litter, supplies and vet care. You provide a quiet room, time and lots of love. Most fosters care for a cat for two to six weeks.',
  },
  {
    id: 'return',
    question: 'What if the adoption does not work out?',
    answer: 'We will always take a Whisker Haven cat back, at any age and for any reason. Please contact us first so we can help with any problems. Many issues can be solved with a little advice.',
  },
  {
    id: 'renters',
    question: 'Can I adopt if I rent my home?',
    answer: 'Yes! Many of our adopters rent. We just ask that you bring written permission from your landlord, or a copy of your lease that shows pets are allowed.',
  },
  {
    id: 'donate',
    question: 'What donations do you need most?',
    answer: 'Unscented clumping litter, wet kitten food and gift cards to local pet stores help the most. You can drop off donations during our opening hours.',
  },
];

function AboutPage() {
  return (
    <div className="about-page">
      <h1>About Whisker Haven</h1>

      <div className="about-page__intro">
        <div className="about-page__story">
          <h2>Our story</h2>
          <p>
            Whisker Haven started in 2016 when three neighbors began fostering kittens from their
            kitchens. Today we are a network of more than thirty foster homes and a small adoption
            center on Maple Lane.
          </p>
          <p>
            We are entirely run by volunteers. Every adoption fee and donation goes straight to food,
            litter and veterinary care for the cats in our program.
          </p>
        </div>

        <section className="about-page__hours" aria-labelledby="hours-heading">
          <h2 id="hours-heading">Adoption center hours</h2>
          <table className="about-page__table">
            <caption className="visually-hidden">Opening hours by day</caption>
            <tbody>
              <tr><th scope="row">Monday</th><td>Closed</td></tr>
              <tr><th scope="row">Tuesday</th><td>Closed</td></tr>
              <tr><th scope="row">Wednesday</th><td>11am – 6pm</td></tr>
              <tr><th scope="row">Thursday</th><td>11am – 6pm</td></tr>
              <tr><th scope="row">Friday</th><td>11am – 7pm</td></tr>
              <tr><th scope="row">Saturday</th><td>10am – 5pm</td></tr>
              <tr><th scope="row">Sunday</th><td>10am – 4pm</td></tr>
            </tbody>
          </table>
        </section>
      </div>

      <section className="about-page__faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Frequently asked questions</h2>
        <Accordion items={FAQS} />
      </section>
    </div>
  );
}

export default AboutPage;
