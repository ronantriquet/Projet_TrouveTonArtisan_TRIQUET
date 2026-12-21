import { useState } from 'react';
import { api } from '../api/client.js';

const VIDE = { nom: '', email: '', objet: '', message: '', site: '' };

// Mêmes règles que l'API : le navigateur aide l'utilisateur, le serveur fait foi
function valider(f) {
  const e = {};
  if (f.nom.trim().length < 2) e.nom = 'Indiquez votre nom (2 caractères minimum).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Indiquez une adresse e-mail valide, par exemple nom@exemple.fr.';
  if (f.objet.trim().length < 2) e.objet = 'Indiquez l’objet de votre demande.';
  if (f.message.trim().length < 10) e.message = 'Votre message doit contenir au moins 10 caractères.';
  return e;
}

/**
 * Formulaire de contact (nom, e-mail, objet, message) : envoie un e-mail à l'artisan.
 * Accessible : étiquettes visibles, erreurs reliées aux champs, statut annoncé.
 */
export default function FormulaireContact({ idArtisan, nomArtisan }) {
  const [champs, setChamps] = useState(VIDE);
  const [erreurs, setErreurs] = useState({});
  const [statut, setStatut] = useState({ type: null, texte: '' });
  const [envoi, setEnvoi] = useState(false);

  const modifier = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

  async function envoyer(e) {
    e.preventDefault();
    const trouvees = valider(champs);
    setErreurs(trouvees);
    if (Object.keys(trouvees).length > 0) {
      // Place le curseur sur le premier champ en erreur
      document.getElementById(`contact-${Object.keys(trouvees)[0]}`)?.focus();
      setStatut({ type: 'erreur', texte: 'Le formulaire contient des erreurs. Corrigez-les puis renvoyez-le.' });
      return;
    }

    setEnvoi(true);
    setStatut({ type: null, texte: '' });
    try {
      const reponse = await api.contacter(idArtisan, champs);
      setChamps(VIDE);
      setStatut({ type: 'succes', texte: reponse.message });
    } catch (err) {
      // Erreurs renvoyées par le serveur, rattachées à leur champ
      const serveur = {};
      err.details.forEach((d) => { serveur[d.champ] = d.message; });
      setErreurs(serveur);
      setStatut({ type: 'erreur', texte: err.message });
    } finally {
      setEnvoi(false);
    }
  }

  const champ = (nom, libelle, type = 'text', props = {}) => (
    <div className="mb-3">
      <label htmlFor={`contact-${nom}`} className="form-label fw-semibold">
        {libelle} <span aria-hidden="true">*</span>
      </label>
      {type === 'textarea' ? (
        <textarea
          id={`contact-${nom}`} name={nom} rows="6" required
          className={`form-control ${erreurs[nom] ? 'is-invalid' : ''}`}
          value={champs[nom]} onChange={modifier}
          aria-invalid={Boolean(erreurs[nom])}
          aria-describedby={erreurs[nom] ? `erreur-${nom}` : undefined}
          {...props}
        />
      ) : (
        <input
          id={`contact-${nom}`} name={nom} type={type} required
          className={`form-control ${erreurs[nom] ? 'is-invalid' : ''}`}
          value={champs[nom]} onChange={modifier}
          aria-invalid={Boolean(erreurs[nom])}
          aria-describedby={erreurs[nom] ? `erreur-${nom}` : undefined}
          {...props}
        />
      )}
      {erreurs[nom] && (
        <div id={`erreur-${nom}`} className="invalid-feedback d-block">{erreurs[nom]}</div>
      )}
    </div>
  );

  return (
    <form className="formulaire position-relative" onSubmit={envoyer} noValidate>
      <h2 className="h3">Contacter {nomArtisan}</h2>
      <p className="small">Les champs marqués d’un astérisque (*) sont obligatoires.</p>

      {champ('nom', 'Votre nom', 'text', { autoComplete: 'name', maxLength: 100 })}
      {champ('email', 'Votre adresse e-mail', 'email', { autoComplete: 'email', maxLength: 150 })}
      {champ('objet', 'Objet', 'text', { maxLength: 150 })}
      {champ('message', 'Message', 'textarea', { maxLength: 2000 })}

      {/* Piège à robots : invisible pour les humains, doit rester vide */}
      <div className="piege" aria-hidden="true">
        <label htmlFor="contact-site">Ne pas remplir ce champ</label>
        <input id="contact-site" name="site" type="text" tabIndex={-1} autoComplete="off" value={champs.site} onChange={modifier} />
      </div>

      <div aria-live="polite">
        {statut.type && (
          <p className={`message-statut message-statut--${statut.type}`} role={statut.type === 'erreur' ? 'alert' : 'status'}>
            {statut.texte}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn-primary btn-lg" disabled={envoi}>
        {envoi ? 'Envoi en cours…' : 'Envoyer ma demande'}
      </button>
    </form>
  );
}
