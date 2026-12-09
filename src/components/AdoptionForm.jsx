import { useRef, useState } from 'react';
import './AdoptionForm.css';
import cats from '../data/cats.js';

const HOME_TYPES = [
  { value: 'apartment', label: 'Apartment or condo' },
  { value: 'house', label: 'House' },
  { value: 'other', label: 'Other' },
];

function getEmptyForm(preferredCat) {
  return { name: '', email: '', phone: '', cat: preferredCat, home: '', message: '', agree: false };
}

function validate(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter an email address like name@example.com.';
  }
  const phoneDigits = values.phone.replace(/\D/g, '');
  if (values.phone.trim() && phoneDigits.length !== 10) {
    errors.phone = 'Please enter a 10-digit phone number, or leave this blank.';
  }
  if (!values.cat) {
    errors.cat = 'Please choose a cat, or choose "Not sure yet".';
  }
  if (!values.home) {
    errors.home = 'Please tell us what kind of home you live in.';
  }
  if (!values.agree) {
    errors.agree = 'Please confirm that everyone in your home agrees to adopt.';
  }
  return errors;
}

const FIELD_ORDER = ['name', 'email', 'phone', 'cat', 'home', 'agree'];

function AdoptionForm({ preferredCat, onSubmitApplication }) {
  const [values, setValues] = useState(() => getEmptyForm(preferredCat));
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState('');
  const formRef = useRef(null);

  function updateValue(field, value) {
    setValues({ ...values, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  }

  function handleBlur(field) {
    const fieldError = validate(values)[field];
    // Only show a blur message once the person has typed something.
    if (values[field] && fieldError) {
      setErrors({ ...errors, [field]: fieldError });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);
    const firstError = FIELD_ORDER.find((field) => newErrors[field]);
    if (firstError) {
      setConfirmation('');
      const target = formRef.current.querySelector(`[name="${firstError}"]`);
      target.focus();
      return;
    }
    const catName = cats.find((cat) => cat.id === values.cat)?.name ?? 'Not sure yet';
    onSubmitApplication({
      id: `${Date.now()}`,
      name: values.name.trim(),
      email: values.email.trim(),
      catName,
      home: HOME_TYPES.find((type) => type.value === values.home).label,
    });
    setConfirmation(
      `Thank you, ${values.name.trim()}! We received your application and will email ${values.email.trim()} within two days.`,
    );
    setValues(getEmptyForm(''));
  }

  function describedBy(field, hintId) {
    const ids = [hintId, errors[field] ? `${field}-error` : null].filter(Boolean);
    return ids.length ? ids.join(' ') : undefined;
  }

  return (
    <section className="adoption-form" aria-labelledby="form-heading">
      <h2 id="form-heading">Adoption application</h2>
      <p className="adoption-form__note">Fields marked with * are required.</p>

      <div className="adoption-form__status" role="status">
        {confirmation && <p className="adoption-form__success">{confirmation}</p>}
      </div>

      <form ref={formRef} className="adoption-form__form" noValidate onSubmit={handleSubmit}>
        <div className="adoption-form__field">
          <label htmlFor="name">Full name *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy('name')}
            onChange={(event) => updateValue('name', event.target.value)}
          />
          {errors.name && <p id="name-error" className="adoption-form__error">{errors.name}</p>}
        </div>

        <div className="adoption-form__field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy('email')}
            onChange={(event) => updateValue('email', event.target.value)}
            onBlur={() => handleBlur('email')}
          />
          {errors.email && <p id="email-error" className="adoption-form__error">{errors.email}</p>}
        </div>

        <div className="adoption-form__field">
          <label htmlFor="phone">Phone (optional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy('phone', 'phone-hint')}
            onChange={(event) => updateValue('phone', event.target.value)}
            onBlur={() => handleBlur('phone')}
          />
          <p id="phone-hint" className="adoption-form__hint">Example: 503-555-0142</p>
          {errors.phone && <p id="phone-error" className="adoption-form__error">{errors.phone}</p>}
        </div>

        <div className="adoption-form__field">
          <label htmlFor="cat">Which cat are you interested in? *</label>
          <select
            id="cat"
            name="cat"
            value={values.cat}
            aria-invalid={errors.cat ? true : undefined}
            aria-describedby={describedBy('cat')}
            onChange={(event) => updateValue('cat', event.target.value)}
          >
            <option value="">Choose a cat</option>
            {cats.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
            <option value="undecided">Not sure yet</option>
          </select>
          {errors.cat && <p id="cat-error" className="adoption-form__error">{errors.cat}</p>}
        </div>

        <fieldset
          className="adoption-form__fieldset"
          aria-describedby={describedBy('home')}
        >
          <legend>What kind of home do you live in? *</legend>
          {HOME_TYPES.map((type) => (
            <div className="adoption-form__choice" key={type.value}>
              <input
                id={`home-${type.value}`}
                name="home"
                type="radio"
                value={type.value}
                checked={values.home === type.value}
                onChange={(event) => updateValue('home', event.target.value)}
              />
              <label htmlFor={`home-${type.value}`}>{type.label}</label>
            </div>
          ))}
          {errors.home && <p id="home-error" className="adoption-form__error">{errors.home}</p>}
        </fieldset>

        <div className="adoption-form__field">
          <label htmlFor="message">Tell us about your home and other pets (optional)</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={values.message}
            onChange={(event) => updateValue('message', event.target.value)}
          ></textarea>
        </div>

        <div className="adoption-form__field">
          <div className="adoption-form__choice">
            <input
              id="agree"
              name="agree"
              type="checkbox"
              checked={values.agree}
              aria-invalid={errors.agree ? true : undefined}
              aria-describedby={describedBy('agree')}
              onChange={(event) => updateValue('agree', event.target.checked)}
            />
            <label htmlFor="agree">Everyone in my home agrees to adopt a cat *</label>
          </div>
          {errors.agree && <p id="agree-error" className="adoption-form__error">{errors.agree}</p>}
        </div>

        <button className="button button--cta adoption-form__submit" type="submit">
          Send application
        </button>
      </form>
    </section>
  );
}

export default AdoptionForm;
