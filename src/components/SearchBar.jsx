// Barre de recherche réutilisable (champ contrôlé).
// Le parent garde la valeur et la donne par les props.
function SearchBar({ value, onChange, placeholder = 'Rechercher...' }) {
  return (
    <input
      type="text"
      className="form-control"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBar;
