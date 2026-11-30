// Crée un fichier CSV et le télécharge dans le navigateur.
// headers : ['Titre', 'Adhérent', ...]   rows : [['Le Pain nu', 'Hamza Fassi', ...], ...]

// Met une valeur entre guillemets (et double les guillemets internes)
// pour que les virgules, points-virgules ou retours à la ligne ne cassent pas le fichier.
function escapeCell(value) {
  const text = String(value ?? '');
  return `"${text.replace(/"/g, '""')}"`;
}

export function downloadCSV(filename, headers, rows) {
  // Séparateur ";" : c'est celui qu'Excel attend en français
  const lines = [headers, ...rows].map((row) => row.map(escapeCell).join(';'));
  const content = lines.join('\r\n');

  // BOM (caractère invisible U+FEFF) : permet à Excel d'afficher correctement les accents (é, è, à...)
  const BOM = String.fromCharCode(0xfeff);
  const blob = new Blob([BOM + content], { type: 'text/csv;charset=utf-8;' });

  // On crée un lien invisible, on clique dessus, puis on le supprime
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
