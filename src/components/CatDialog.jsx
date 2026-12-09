import { useEffect, useRef } from 'react';
import './CatDialog.css';

const GOOD_WITH_LABELS = { kids: 'Kids', dogs: 'Dogs', cats: 'Other cats' };

function CatDialog({ cat, onClose, onApply }) {
  const dialogRef = useRef(null);

  // Open the dialog as a true modal with showModal() (never by setting "open").
  useEffect(() => {
    const dialog = dialogRef.current;
    if (cat && !dialog.open) {
      dialog.showModal();
    }
  }, [cat]);

  // Tell the parent when the dialog closes (Close button or Escape key).
  useEffect(() => {
    const dialog = dialogRef.current;
    function handleClose() {
      onClose();
    }
    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  function handleApply() {
    dialogRef.current.close();
    onApply(cat.id);
  }

  const goodWith = cat?.goodWith.length
    ? cat.goodWith.map((item) => GOOD_WITH_LABELS[item]).join(', ')
    : 'Prefers to be the only pet';

  return (
    <dialog ref={dialogRef} className="cat-dialog" aria-labelledby="cat-dialog-title">
      {cat && (
        <div className="cat-dialog__content">
          <img className="cat-dialog__image" src={cat.image} alt={cat.alt} width="320" height="240" />
          <div className="cat-dialog__text">
            <h2 id="cat-dialog-title" className="cat-dialog__title">Meet {cat.name}</h2>
            <p>{cat.story}</p>
            <table className="cat-dialog__facts">
              <caption className="visually-hidden">Facts about {cat.name}</caption>
              <tbody>
                <tr>
                  <th scope="row">Age</th>
                  <td>{cat.ageText}</td>
                </tr>
                <tr>
                  <th scope="row">Sex</th>
                  <td>{cat.sex === 'female' ? 'Female' : 'Male'}</td>
                </tr>
                <tr>
                  <th scope="row">Good with</th>
                  <td>{goodWith}</td>
                </tr>
                <tr>
                  <th scope="row">Adoption fee</th>
                  <td>{cat.age === 'kitten' ? '$150' : cat.age === 'senior' ? '$40' : '$100'}</td>
                </tr>
              </tbody>
            </table>
            <div className="cat-dialog__actions">
              <button className="button button--cta" type="button" onClick={handleApply}>
                Apply to adopt {cat.name}
              </button>
              <button className="button" type="button" onClick={() => dialogRef.current.close()}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default CatDialog;
