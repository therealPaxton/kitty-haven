import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__group">
          <p className="footer__name">Whisker Haven Cat Rescue</p>
          <p className="footer__text">A fictional volunteer-run cat rescue created for a class project.</p>
        </div>
        <div className="footer__group">
          <p className="footer__heading">Visit us</p>
          <p className="footer__text">
            482 Maple Lane, Portland, OR
            <br />
            Wed–Sun, 11am–6pm
          </p>
        </div>
        <ul className="footer__links">
          <li><a className="footer__link" href="#cats">Meet the cats</a></li>
          <li><a className="footer__link" href="#adopt">How to adopt</a></li>
          <li><a className="footer__link" href="#about">About us</a></li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
