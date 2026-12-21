import Seo from '../components/Seo.jsx';

/**
 * Pages légales vides : elles seront rédigées plus tard par un cabinet spécialisé.
 */
export default function PageLegale({ titre }) {
  return (
    <div className="container py-5">
      <Seo titre={titre} description={`${titre} du site Trouve ton artisan de la Région Auvergne-Rhône-Alpes.`} />
      <h1>{titre}</h1>
      <p className="lead">Page en construction.</p>
      <p>Le contenu de cette page sera bientôt disponible.</p>
    </div>
  );
}
