import { html } from 'hono/html'

interface LayoutProps {
  children: any
  title?: string
  description?: string
}

export const Layout = ({ children, title = 'Friperie les minis éléphants | Vêtements enfants et maternité', description = 'Friperie locale pour bébés, enfants et maternité à Repentigny / L\'Épiphanie. Des petits trésors à prix tout doux.' }: LayoutProps) => html`
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  
  <!-- SEO Local & Open Graph -->
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_CA">
  
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
  
  <!-- Styles -->
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <header class="header">
    <div class="container">
      <a href="/" class="logo">
        <img src="/assets/logo.png" alt="Logo Friperie les minis éléphants" width="40" height="40" />
        les minis éléphants
      </a>
      <nav class="nav">
        <a href="#arrivages" class="nav-link">Arrivages</a>
        <a href="#fonctionnement" class="nav-link">Comment ça marche</a>
        <a href="#faq" class="nav-link">FAQ</a>
        <a href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20éléphants" target="_blank" class="btn btn-primary">Nous écrire</a>
      </nav>
    </div>
  </header>

  <main>
    ${children}
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>Friperie les minis éléphants</h3>
          <p>Friperie locale pour bébés, enfants et maternité. Des petits trésors soigneusement sélectionnés pour les familles.</p>
          <p>📍 Repentigny / L'Épiphanie, Québec</p>
        </div>
        <div class="footer-links">
          <h4>Liens rapides</h4>
          <ul>
            <li><a href="#arrivages">Derniers arrivages</a></li>
            <li><a href="#fonctionnement">Comment commander</a></li>
            <li><a href="#livraison">Livraison & Ramassage</a></li>
            <li><a href="#faq">Questions fréquentes</a></li>
          </ul>
        </div>
        <div class="footer-links">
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
</body>
</html>
`
