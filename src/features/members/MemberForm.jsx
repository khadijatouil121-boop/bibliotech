// Formulaire réutilisable pour INSCRIRE ou MODIFIER un adhérent.
import { useEffect, useRef, useState } from 'react';
import { today } from '../../utils/dates';

const EMPTY_MEMBER = {
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  dateInscription: '',
};

function validate(values) {
  const errors = {};

  if (!values.nom.trim()) errors.nom = 'Le nom est obligatoire.';
  if (!values.prenom.trim()) errors.prenom = 'Le prénom est obligatoire.';

  // Expression régulière simple : texte@texte.texte
  if (!values.email.trim()) {
    errors.email = "L'email est obligatoire.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "L'email n'est pas valide.";
  }

  // Téléphone marocain : 10 chiffres commençant par 0 (ex : 0612345678)
  if (!values.telephone.trim()) {
    errors.telephone = 'Le téléphone est obligatoire.';
  } else if (!/^0\d{9}$/.test(values.telephone)) {
    errors.telephone = 'Le téléphone doit contenir 10 chiffres et commencer par 0.';
  }

  if (!values.dateInscription) errors.dateInscription = "La date d'inscription est obligatoire.";

  return errors;
}

function MemberForm({ initialValues, onSubmit, submitLabel = 'Enregistrer' }) {
  // Pour une nouvelle inscription, la date du jour est proposée par défaut
  const startValues = { ...EMPTY_MEMBER, dateInscription: today(), ...initialValues };

  const [values, setValues] = useState(startValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [saving, setSaving] = useState(false);

  const nomRef = useRef(null);
  useEffect(() => {
    nomRef.current.focus();
  }, []);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSaving(true);
    setServerError(null);
    try {
      await onSubmit(values);
    } catch (err) {
      setServerError(err.message || "Erreur lors de l'enregistrement.");
      setSaving(false);
    }
  };

  const handleReset = () => {
    setValues(startValues);
    setErrors({});
    setServerError(null);
    nomRef.current.focus();
  };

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

      <div className="row">
        <div className="col-md-6">{renderInput('nom', 'Nom *', 'text', nomRef)}</div>
        <div className="col-md-6">{renderInput('prenom', 'Prénom *')}</div>
      </div>
      <div className="row">
        <div className="col-md-6">{renderInput('email', 'Email *', 'email')}</div>
        <div className="col-md-6">{renderInput('telephone', 'Téléphone *', 'tel')}</div>
      </div>
      {renderInput('dateInscription', "Date d'inscription *", 'date')}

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

export default MemberForm;
