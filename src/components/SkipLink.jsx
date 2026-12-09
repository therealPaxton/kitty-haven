import './SkipLink.css';

function SkipLink() {
  // The skiplink focuses <main> directly instead of changing the URL hash,
  // so it never fights with the hash-based page routing.
  function handleClick(event) {
    event.preventDefault();
    const main = document.querySelector('#main');
    main.focus();
    main.scrollIntoView();
  }

  return (
    <a className="skip-link" href="#main" onClick={handleClick}>
      Skip to main content
    </a>
  );
}

export default SkipLink;
