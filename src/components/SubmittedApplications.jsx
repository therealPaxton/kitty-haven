import './SubmittedApplications.css';

function SubmittedApplications({ applications }) {
  return (
    <section className="submitted-applications" aria-labelledby="submitted-heading">
      <h2 id="submitted-heading">Your applications</h2>
      {applications.length === 0 ? (
        <p className="submitted-applications__empty">
          You have not sent an application yet. Applications you send during this visit will appear here.
        </p>
      ) : (
        <ul className="submitted-applications__list">
          {applications.map((application) => (
            <li className="submitted-applications__item" key={application.id}>
              <p className="submitted-applications__cat">{application.catName}</p>
              <p className="submitted-applications__detail">
                {application.name} · {application.email}
                <br />
                {application.home}
              </p>
              <p className="submitted-applications__status">Status: Received</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default SubmittedApplications;
