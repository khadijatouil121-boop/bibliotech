// Formulaire réutilisable pour AJOUTER ou MODIFIER un livre.
// Props :
//   initialValues : valeurs de départ (vides pour l'ajout, le livre pour la modification)
//   onSubmit      : fonction appelée avec les données quand le formulaire est valide
//   submitLabel   : texte du bouton
import { useEffect, useRef, useState } from 'react';

const EMPTY_BOOK = {
  titre: '',
  auteur: '',
  categorie: '',
  annee: '',
  isbn: '',
  disponible: true,
  couverture: '',
};

// Vérifie les champs et renvoie un objet { champ: 'message d'erreur' }
function validate(values) {
  const errors = {};
  const currentYear = new Date().getFullYear();

  if (!values.titre.trim()) errors.titre = 'Le titre est obligatoire.';
  if (!values.auteur.trim()) errors.auteur = "L'auteur est obligatoire.";
  if (!values.categorie.trim()) errors.categorie = 'La catégorie est obligatoire.';

  const annee = Number(values.annee);
  if (!values.annee) {
    errors.annee = "L'année est obligatoire.";
  } else if (!Number.isInteger(annee) || annee < 1000 || annee > currentYear) {
    errors.annee = `L'année doit être entre 1000 et ${currentYear}.`;
  }

  if (!values.isbn.trim()) errors.isbn = "L'ISBN est obligatoire.";

  return errors;
}

function BookForm({ initialValues = EMPTY_BOOK, onSubmit, submitLabel = 'Enregistrer' }) {
  const [values, setValues] = useState({ ...EMPTY_BOOK, ...initialValues });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [saving, setSaving] = useState(false);

  // useRef : référence vers le champ "titre" pour lui donner le focus
  const titreRef = useRef(null);
  useEffect(() => {
    titreRef.current.focus();
  }, []);

  // Un seul gestionnaire pour tous les champs (grâce à l'attribut name)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // empêche le rechargement de la page

    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // il y a des erreurs → on arrête

    setSaving(true);
    setServerError(null);
    try {
      await onSubmit({ ...values, annee: Number(values.annee) });
    } catch (err) {
      setServerError(err.message || "Erreur lors de l'enregistrement.");
      setSaving(false);
    }
  };

  // Réinitialiser : on revient aux valeurs de départ
  const handleReset = () => {
    setValues({ ...EMPTY_BOOK, ...initialValues });
    setErrors({});
    setServerError(null);
    titreRef.current.focus();
  };

  // Petite fonction pour éviter de répéter le code de chaque champ texte
  const renderInput = (name, label, type = 'text', ref = null) => (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        ref={ref}
        className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
        value={values[name]}
        onChange={handleChange}
      />
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="card card-body shadow-sm">
      {serverError && <div className="alert alert-danger">{serverError}</div>}

      {renderInput('titre', 'Titre *', 'text', titreRef)}
      {renderInput('auteur', 'Auteur *')}

      <div className="row">
        <div className="col-md-6">{renderInput('categorie', 'Catégorie *')}</div>
        <div className="col-md-6">{renderInput('annee', 'Année *', 'number')}</div>
      </div>

      {renderInput('isbn', 'ISBN *')}
      {renderInput('couverture', 'URL de la couverture (facultatif)')}

      <div className="form-check mb-3">
        <input
          id="disponible"
          name="disponible"
          type="checkbox"
          className="form-check-input"
          checked={values.disponible}
          onChange={handleChange}
        />
        <label htmlFor="disponible" className="form-check-label">
          Disponible
        </label>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Enregistrement...' : submitLabel}
        </button>
        <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
          Réinitialiser
        </button>
      </div>
    </form>
  );
}

export default BookForm;
