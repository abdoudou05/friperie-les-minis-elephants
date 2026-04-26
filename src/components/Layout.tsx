import { html } from 'hono/html'

interface LayoutProps {
  children: any
  title?: string
  description?: string
}

export const Layout = ({
  children,
  title = 'Friperie les minis éléphants | Seconde main pour familles à Repentigny',
  description = 'Friperie pour bébés, enfants et maternité à Repentigny, Québec. Trouvailles inspectées, prix doux et réservation simple par message.',
}: LayoutProps) => html`
<!DOCTYPE html>
<html lang="fr-CA">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="index, follow">
  <meta name="theme-color" content="#0f6f67">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_CA">
  <meta property="og:image" content="/assets/hero.png">
  <link rel="icon" href="/assets/logo.png">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <header class="site-header" aria-label="En-tête principal">
    <a href="#accueil" class="brand" aria-label="Friperie les minis éléphants - accueil">
      <img src="/assets/logo.png" alt="" width="72" height="72">
      <span>Friperie<br>les minis éléphants</span>
    </a>
    <nav class="main-nav" aria-label="Navigation principale">
      <a class="is-active" href="#accueil">Accueil</a>
      <a href="#trouvailles">Nouveautés</a>
      <a href="#trouvailles">Bébés</a>
      <a href="#trouvailles">Enfants</a>
      <a href="#trouvailles">Maternité</a>
      <a href="#histoire">À propos</a>
      <a href="#fonctionnement">Comment acheter</a>
    </nav>
    <div class="header-tools">
      <a class="location-link" href="#visite" aria-label="Secteur desservi">⌖ <span>Repentigny, Québec</span></a>
      <a class="icon-link" href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20%C3%A9l%C3%A9phants" target="_blank" rel="noopener noreferrer" aria-label="Nous écrire">♡</a>
    </div>
  </header>

  <main id="contenu">
    ${children}
  </main>

  <footer class="footer">
    <div class="footer-top">
      <div>
        <img src="/assets/logo.png" alt="" width="52" height="52">
      <h2>Friperie les minis éléphants</h2>
        <p>Seconde main pour bébés, enfants et maternité dans le secteur de Repentigny, Québec.</p>
      </div>
      <nav aria-label="Liens de pied de page">
        <a href="#trouvailles">Voir les trouvailles</a>
        <a href="#fonctionnement">Comment acheter</a>
        <a href="#confidentialite">Confidentialité</a>
        <a href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20%C3%A9l%C3%A9phants" target="_blank" rel="noopener noreferrer">Facebook</a>
      </nav>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Friperie les minis éléphants. Tous droits réservés.</p>
      <p>Site sans témoins de profilage, sans compte client et sans paiement en ligne.</p>
    </div>
  </footer>

  <div class="mobile-cta">
    <a class="btn btn-primary" href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20%C3%A9l%C3%A9phants" target="_blank" rel="noopener noreferrer">Écrire à la boutique</a>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const revealItems = document.querySelectorAll('.reveal');

      if (!reducedMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.16 });
        revealItems.forEach((item) => observer.observe(item));
      } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
      }

      const chips = document.querySelectorAll('.filter-chip');
      const items = document.querySelectorAll('.gallery-item');
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          const filter = chip.getAttribute('data-filter');
          chips.forEach((button) => button.classList.remove('is-active'));
          chip.classList.add('is-active');
          items.forEach((item) => {
            const visible = filter === 'Tous' || item.getAttribute('data-tag') === filter;
            item.toggleAttribute('hidden', !visible);
          });
        });
      });

      const lightbox = document.querySelector('.lightbox');
      const lightboxImage = document.querySelector('.lightbox img');
      const closeLightbox = document.querySelector('.lightbox-close');

      items.forEach((item) => {
        item.addEventListener('click', () => {
          const src = item.getAttribute('data-src');
          if (!src || !lightbox || !lightboxImage) return;
          lightboxImage.setAttribute('src', src);
          lightboxImage.setAttribute('alt', item.getAttribute('aria-label') || 'Trouvaille');
          lightbox.setAttribute('aria-hidden', 'false');
          document.body.classList.add('has-lightbox');
          closeLightbox && closeLightbox.focus();
        });
      });

      const close = () => {
        if (!lightbox) return;
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('has-lightbox');
      };

      closeLightbox && closeLightbox.addEventListener('click', close);
      lightbox && lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) close();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') close();
      });

      const mobileCta = document.querySelector('.mobile-cta');
      const updateMobileCta = () => {
        if (!mobileCta) return;
        mobileCta.classList.toggle('is-visible', window.scrollY > Math.min(720, window.innerHeight * 0.75));
      };
      updateMobileCta();
      window.addEventListener('scroll', updateMobileCta, { passive: true });
    });
  </script>
</body>
</html>
`
