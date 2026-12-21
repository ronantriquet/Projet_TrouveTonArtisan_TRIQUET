/**
 * Note sur cinq affichée avec des étoiles (pleines, demi, vides).
 * Les lecteurs d'écran lisent « Note : 4,5 sur 5 » au lieu des dessins.
 */
const CHEMIN = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z';

function Etoile({ remplissage, id }) {
  // remplissage : 1 = pleine, 0.5 = moitié, 0 = vide
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id}>
          <stop offset={`${remplissage * 100}%`} stopColor="currentColor" />
          <stop offset={`${remplissage * 100}%`} stopColor="transparent" />
        </linearGradient>
      </defs>
      <path d={CHEMIN} fill={`url(#${id})`} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Etoiles({ note, idUnique }) {
  const valeur = Number(note);
  const texte = valeur.toLocaleString('fr-FR', { minimumFractionDigits: 1 });

  return (
    <span className="etoiles" role="img" aria-label={`Note : ${texte} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const reste = valeur - (n - 1);
        const remplissage = reste >= 1 ? 1 : reste >= 0.5 ? 0.5 : 0;
        return <Etoile key={n} remplissage={remplissage} id={`etoile-${idUnique}-${n}`} />;
      })}
      <span className="etoiles__valeur" aria-hidden="true">{texte}</span>
    </span>
  );
}
