/**
 * États d'attente et d'erreur, annoncés aux lecteurs d'écran.
 */
export function Chargement({ texte = 'Chargement…' }) {
  return (
    <div className="d-flex align-items-center gap-2 py-4" role="status">
      <span className="spinner-border spinner-border-sm text-primary" aria-hidden="true" />
      <span>{texte}</span>
    </div>
  );
}

export function MessageErreur({ children }) {
  return (
    <p className="message-statut message-statut--erreur my-4" role="alert">
      {children}
    </p>
  );
}
