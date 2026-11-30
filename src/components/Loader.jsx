// Petit composant réutilisable : affiche un indicateur de chargement.
function Loader() {
  return (
    <div className="text-center my-5">
      <div className="spinner-border text-primary" role="status"></div>
      <p className="mt-2">Chargement...</p>
    </div>
  );
}

export default Loader;
