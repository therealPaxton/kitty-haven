import './AdoptPage.css';
import AdoptionTabs from './AdoptionTabs.jsx';
import AdoptionForm from './AdoptionForm.jsx';
import SubmittedApplications from './SubmittedApplications.jsx';

function AdoptPage({ preferredCat, applications, onSubmitApplication }) {
  return (
    <div className="adopt-page">
      <h1>Adopt a cat</h1>
      <p className="page__intro">
        Adopting from Whisker Haven is simple. Learn how the process works, then send us an
        application and a volunteer will get in touch within two days.
      </p>

      <AdoptionTabs />

      <div className="adopt-page__form-area">
        <AdoptionForm preferredCat={preferredCat} onSubmitApplication={onSubmitApplication} />
        <SubmittedApplications applications={applications} />
      </div>
    </div>
  );
}

export default AdoptPage;
