import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

/**
 * Gabarit commun : lien d'évitement, header, contenu de la page, footer.
 * À chaque changement de page, on remonte en haut et on place le focus
 * sur le contenu, pour les utilisateurs de clavier et de lecteur d'écran.
 */
export default function Layout() {
  const { pathname, search } = useLocation();
  const contenu = useRef(null);
  const premierAffichage = useRef(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (premierAffichage.current) {
      premierAffichage.current = false;
      return;
    }
    contenu.current?.focus();
  }, [pathname, search]);

  return (
    <>
      <a href="#contenu" className="lien-evitement visually-hidden-focusable">Aller au contenu</a>
      <Header />
      <main id="contenu" ref={contenu} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
