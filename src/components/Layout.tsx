import { html } from 'hono/html'

interface LayoutProps {
  children: any
  title?: string
  description?: string
}

export const Layout = ({ children, title = 'Friperie les minis éléphants | Boutique de seconde main', description = 'Friperie locale pour bébés, enfants et maternité à Repentigny / L\'Épiphanie. Des trésors à prix tout doux pour les familles d\'ici.' }: LayoutProps) => html`
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_CA">
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
  
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <header class="header">
    <div class="container">
      <a href="/" class="logo">
        <img src="/assets/logo.png" alt="Logo" width="48" height="48" />
        les minis éléphants
      </a>
      <nav class="nav">
        <a href="#galerie" class="nav-link">Dernières trouvailles</a>
        <a href="#histoire" class="nav-link">Notre histoire</a>
        <a href="#fonctionnement" class="nav-link">Comment acheter</a>
        <a href="https://m.me/" target="_blank" class="btn btn-primary">Nous écrire</a>
      </nav>
    </div>
  </header>

  <main>
    ${children}
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand animate-on-scroll">
          <h3>les minis éléphants</h3>
          <p>La friperie locale qui grandit avec votre famille. Des trésors écoresponsables pour bébés, enfants et maternité.</p>
          <p>📍 Repentigny / L'Épiphanie, Québec</p>
        </div>
        <div class="footer-links animate-on-scroll delay-1">
          <h4>Liens rapides</h4>
          <ul>
            <li><a href="#galerie">Trouvailles</a></li>
            <li><a href="#histoire">Notre histoire</a></li>
            <li><a href="#fonctionnement">Comment ça marche</a></li>
          </ul>
        </div>
        <div class="footer-links animate-on-scroll delay-2">
          <h4>Nous joindre</h4>
          <ul>
            <li><a href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20éléphants" target="_blank">Page Facebook</a></li>
            <li><a href="https://m.me/" target="_blank">Messenger</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Friperie les minis éléphants. Tous droits réservés.</p>
      </div>
    </div>
  </footer>

  <div class="sticky-mobile-cta">
    <a href="https://m.me/" target="_blank" class="btn btn-messenger">
      Écrire sur Messenger
    </a>
  </div>

  <script>
    // Intersection Observer for scroll animations
    document.addEventListener("DOMContentLoaded", () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      });

      document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
      });
    });
  </script>
</body>
</html>
`
