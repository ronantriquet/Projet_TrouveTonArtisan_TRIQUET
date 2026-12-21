/**
 * Envoi des e-mails du formulaire de contact (Nodemailer + SMTP Brevo).
 *
 * MAIL_REDIRECT_TO : en démonstration, tous les e-mails sont envoyés à cette
 * adresse au lieu de l'artisan. Les adresses du jeu d'essai sont fictives
 * et pourraient appartenir à de vraies personnes : on ne leur écrit pas.
 */
import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_REDIRECT_TO } = process.env;

// Sans SMTP configuré (développement), l'e-mail est seulement affiché dans la console
const transporteur = SMTP_HOST
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      requireTLS: Number(SMTP_PORT) !== 465, // chiffrement obligatoire
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : nodemailer.createTransport({ jsonTransport: true });

/**
 * @param {object} artisan  { nom, email }
 * @param {object} demande  { nom, email, objet, message } déjà validés
 */
export async function envoyerDemande(artisan, demande) {
  const destinataire = MAIL_REDIRECT_TO || artisan.email;

  const info = await transporteur.sendMail({
    from: MAIL_FROM || 'Trouve ton artisan <no-reply@trouve-ton-artisan.fr>',
    to: destinataire,
    replyTo: demande.email, // l'artisan répond directement au particulier
    subject: `[Trouve ton artisan] ${demande.objet}`,
    // Texte brut uniquement : aucun code HTML du visiteur n'est interprété
    text: [
      `Bonjour ${artisan.nom},`,
      '',
      'Vous avez reçu une demande via la plateforme « Trouve ton artisan » :',
      '',
      `Nom : ${demande.nom}`,
      `E-mail : ${demande.email}`,
      `Objet : ${demande.objet}`,
      '',
      demande.message,
      '',
      '—',
      'Merci de répondre sous 48 h. Répondez simplement à cet e-mail.',
      MAIL_REDIRECT_TO ? `(Démonstration : destinataire réel ${artisan.email})` : '',
    ].join('\n'),
  });

  if (!SMTP_HOST) console.log('[mail de développement]', info.message);
  return info;
}
