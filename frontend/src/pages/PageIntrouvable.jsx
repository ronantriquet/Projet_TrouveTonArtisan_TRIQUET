import { Link } from 'react-router';
import Seo from '../components/Seo.jsx';

/** Page 404 : affichée pour toute adresse inconnue (géré par React Router). */
export default function PageIntrouvable() {
  return (
    <div className="container py-5 text-center">
      <Seo titre="Page non trouvée" description="La page demandée n'existe pas ou a été déplacée." />
      <img
        src="/images/404.svg"
        alt="Un artisan perplexe tenant un panneau « 404 »"
        width="320"
        height="240"
        className="img-fluid mb-4"
      />
      <h1>Page non trouvée</h1>
      <p className="lead">La page que vous avez demandée n’existe pas ou a été déplacée.</p>
      <Link to="/" className="btn btn-primary btn-lg mt-2">Retour à l’accueil</Link>
    </div>
  );
}
