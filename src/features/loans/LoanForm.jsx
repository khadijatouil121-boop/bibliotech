// Formulaire d'enregistrement d'un emprunt.
// La date limite est calculée automatiquement : date d'emprunt + 14 jours.
import { useMemo, useState } from 'react';
import { LOAN_DURATION } from './loansSlice';
import { addDays, formatDate, today } from '../../utils/dates';

function LoanForm({ books, members, onSubmit }) {
  const [bookId, setBookId] = useState('');
  const [memberId, setMemberId] = useState('');
  const [dateEmprunt, setDateEmprunt] = useState(today());
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [saving, setSaving] = useState(false);

  // Seuls les livres disponibles peuvent être empruntés
  const availableBooks = useMemo(() => books.filter((b) => b.disponible), [books]);

  // Calcul automatique de la date limite (recalculée quand dateEmprunt change)
  const dateRetourPrevue = useMemo(
    () => (dateEmprunt ? addDays(dateEmprunt, LOAN_DURATION) : ''),
    [dateEmprunt]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!bookId) newErrors.bookId = 'Choisis un livre.';
    if (!memberId) newErrors.memberId = 'Choisis un adhérent.';
    if (!dateEmprunt) newErrors.dateEmprunt = "La date d'emprunt est obligatoire.";
    else if (dateEmprunt > today()) newErrors.dateEmprunt = 'La date ne peut pas être dans le futur.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSaving(true);
    setServerError(null);
    try {
      await onSubmit({ bookId, memberId, dateEmprunt, dateRetourPrevue, dateRetour: null });
    } catch (err) {
      setServerError(err.message || "Erreur lors de l'enregistrement.");
      setSaving(false);
    }
  };

  const handleReset = () => {
    setBookId('');
    setMemberId('');
    setDateEmprunt(today());
    setErrors({});
    setServerError(null);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card card-body shadow-sm">
      {serverError && <div className="alert alert-danger">{serverError}</div>}

      <div className="mb-3">
        <label htmlFor="bookId" className="form-label">Livre *</label>
        <select
          id="bookId"
          className={`form-select ${errors.bookId ? 'is-invalid' : ''}`}
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
        >
          <option value="">-- Choisir un livre disponible --</option>
          {availableBooks.map((b) => (
            <option key={b.id} value={b.id}>
              {b.titre} — {b.auteur}
            </option>
          ))}
        </select>
        {errors.bookId && <div className="invalid-feedback">{errors.bookId}</div>}
        {availableBooks.length === 0 && (
          <div className="form-text text-danger">Aucun livre disponible pour le moment.</div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="memberId" className="form-label">Adhérent *</label>
        <select
          id="memberId"
          className={`form-select ${errors.memberId ? 'is-invalid' : ''}`}
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
        >
          <option value="">-- Choisir un adhérent --</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nom} {m.prenom}
            </option>
          ))}
        </select>
        {errors.memberId && <div className="invalid-feedback">{errors.memberId}</div>}
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="dateEmprunt" className="form-label">Date d'emprunt *</label>
          <input
            id="dateEmprunt"
            type="date"
            className={`form-control ${errors.dateEmprunt ? 'is-invalid' : ''}`}
            value={dateEmprunt}
            onChange={(e) => setDateEmprunt(e.target.value)}
          />
          {errors.dateEmprunt && <div className="invalid-feedback">{errors.dateEmprunt}</div>}
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Date limite de retour (automatique)</label>
          <input type="text" className="form-control" value={formatDate(dateRetourPrevue)} readOnly />
          <div className="form-text">Date d'emprunt + {LOAN_DURATION} jours</div>
        </div>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Enregistrement...' : "Enregistrer l'emprunt"}
        </button>
        <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
          Réinitialiser
        </button>
      </div>
    </form>
  );
}

export default LoanForm;
