import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './components/HomePage.jsx';
import CatsPage from './components/CatsPage.jsx';
import AdoptPage from './components/AdoptPage.jsx';
import AboutPage from './components/AboutPage.jsx';

const PAGES = {
  home: 'Home',
  cats: 'Our Cats',
  adopt: 'Adopt',
  about: 'About Us',
};
const DEFAULT_PAGE = 'home';

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '');
  return PAGES[hash] ? hash : DEFAULT_PAGE;
}

function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [applications, setApplications] = useState([]);
  const [preferredCat, setPreferredCat] = useState('');

  useEffect(() => {
    function handleHashChange() {
      setPage(getPageFromHash());
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    document.title = `${PAGES[page]} | Whisker Haven Cat Rescue`;
    window.scrollTo(0, 0);
  }, [page]);

  function startApplication(catId) {
    setPreferredCat(catId);
    window.location.hash = 'adopt';
  }

  function addApplication(application) {
    setApplications((current) => [...current, application]);
  }

  return (
    <div className="app">
      <Header page={page} pages={PAGES} />
      <main id="main" className="main" tabIndex="-1">
        {page === 'home' && <HomePage />}
        {page === 'cats' && <CatsPage onApply={startApplication} />}
        {page === 'adopt' && (
          <AdoptPage
            preferredCat={preferredCat}
            applications={applications}
            onSubmitApplication={addApplication}
          />
        )}
        {page === 'about' && <AboutPage />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
