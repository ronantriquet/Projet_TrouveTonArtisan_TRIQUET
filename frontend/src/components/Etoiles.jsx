/**
 * Note sur cinq affichée avec des étoiles (pleines, demi, vides).
 * Les lecteurs d'écran lisent « Note : 4,5 sur 5 » au lieu des dessins.
 */
// Contour complet d'une étoile, et sa moitié gauche (pour les demi-étoiles)
const ETOILE = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z';
const MOITIE = 'M12 2.5 9.1 8.6l-6.6.8 4.9 4.6-1.3 6.6 5.9-3.3z';

function Etoile({ type }) {
  // type : « pleine », « demi » ou « vide »
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={ETOILE} fill={type === 'pleine' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      {type === 'demi' && <path d={MOITIE} fill="currentColor" />}
    </svg>
  );
}

export default function Etoiles({ note }) {
  const valeur = Number(note);
  const texte = valeur.toLocaleString('fr-FR', { minimumFractionDigits: 1 });

  return (
    <span className="etoiles" role="img" aria-label={`Note : ${texte} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const reste = valeur - (n - 1);
        const type = reste >= 1 ? 'pleine' : reste >= 0.5 ? 'demi' : 'vide';
        return <Etoile key={n} type={type} />;
      })}
      <span className="etoiles__valeur" aria-hidden="true">{texte}</span>
    </span>
  );
}
