import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import { PAGES_LEGALES } from './components/Footer.jsx';
import Accueil from './pages/Accueil.jsx';
import ListeArtisans from './pages/ListeArtisans.jsx';
import FicheArtisan from './pages/FicheArtisan.jsx';
import PageLegale from './pages/PageLegale.jsx';
import PageIntrouvable from './pages/PageIntrouvable.jsx';

/**
 * Routeur du site. Toute adresse non prévue affiche la page 404.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="categorie/:id" element={<ListeArtisans mode="categorie" />} />
        <Route path="recherche" element={<ListeArtisans mode="recherche" />} />
        <Route path="artisan/:id" element={<FicheArtisan />} />
        {PAGES_LEGALES.map((p) => (
          <Route key={p.chemin} path={p.chemin.slice(1)} element={<PageLegale titre={p.titre} />} />
        ))}
        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  );
}
