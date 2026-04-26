import { Layout } from './components/Layout'
import { html } from 'hono/html'

export const Home = () => (
  <Layout>
    {/* Hero Section */}
    <section class="hero">
      <img src="/assets/hero.png" alt="Vêtements bébé" class="hero-bg" />
      <div class="hero-overlay"></div>
      <div class="container">
        <div class="hero-content">
          <span class="badge">Boutique écoresponsable</span>
          <h1>Des petits trésors pour les minis, à prix tout doux</h1>
          <p>Friperie locale pour bébés, enfants et maternité. Des vêtements et articles soigneusement sélectionnés pour les familles de Repentigny et des environs.</p>
          <div class="hero-buttons">
            <a href="#arrivages" class="btn btn-primary">Voir les arrivages</a>
            <a href="#fonctionnement" class="btn btn-secondary">Comment acheter</a>
          </div>
        </div>
      </div>
    </section>

    {/* Pourquoi nous choisir */}
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>Pourquoi choisir les minis éléphants ?</h2>
          <p>Plus qu'une friperie, une vraie petite boutique communautaire pensée pour vous simplifier la vie.</p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">✨</div>
            <h3>Sélection soignée</h3>
            <p>Des articles de seconde main propres, inspectés et présentés comme en boutique. Que du beau et du bon.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💰</div>
            <h3>Prix accessibles</h3>
            <p>Habiller les enfants coûte cher. Nous offrons une alternative abordable pour l'économie familiale.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🌱</div>
            <h3>Écoresponsable</h3>
            <p>Donnez une deuxième vie aux vêtements. Un choix logique pour la planète et pour le portefeuille.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🤝</div>
            <h3>Approche humaine</h3>
            <p>Un service personnalisé et chaleureux. On jase, on vous conseille, on s'adapte à vos besoins.</p>
          </div>
        </div>
      </div>
    </section>

    {/* Ce qu'on retrouve (Categories) */}
    <section class="section categories">
      <div class="container">
        <div class="section-header">
          <h2>Ce qu'on retrouve en boutique</h2>
          <p>Des vêtements pour chaque étape de la vie de famille, selon nos trouvailles.</p>
        </div>
        <div class="categories-grid">
          <div class="category-card" style="background-color: var(--color-pink-dark);">
            <h3>Bébé (0-24m)</h3>
          </div>
          <div class="category-card" style="background-color: var(--color-sage-dark);">
            <h3>Enfant (2-12 ans)</h3>
          </div>
          <div class="category-card" style="background-color: #E6D0BA;">
            <h3>Maternité</h3>
          </div>
          <div class="category-card" style="background-color: #C2D5E0;">
            <h3>Draps & Essentiels</h3>
          </div>
        </div>
      </div>
    </section>

    {/* Catalog / Arrivages */}
    <section id="arrivages" class="section">
      <div class="container">
        <div class="section-header">
          <h2>Derniers arrivages</h2>
          <p>Voici un aperçu de nos types d'articles. Visitez notre page Facebook pour voir l'inventaire complet du jour.</p>
        </div>
        <div class="catalog-grid">
          {/* Item 1 */}
          <div class="product-card">
            <img src="/assets/product-baby.png" alt="Vêtements bébé" class="product-image" />
            <div class="product-info">
              <span class="product-tag">Bébé</span>
              <h3 class="product-title">Lot cache-couches 0-3 mois</h3>
              <div class="product-price">Prix variables</div>
              <div class="product-status">Selon disponibilité</div>
              <a href="https://m.me/" target="_blank" class="btn btn-secondary" style="width: 100%; text-align: center; display: block;">Demander sur Messenger</a>
            </div>
          </div>
          {/* Item 2 */}
          <div class="product-card">
            <img src="/assets/product-kids.png" alt="Souliers enfant" class="product-image" />
            <div class="product-info">
              <span class="product-tag">Enfant</span>
              <h3 class="product-title">Souliers et bottes</h3>
              <div class="product-price">Prix abordables</div>
              <div class="product-status">Arrivages fréquents</div>
              <a href="https://m.me/" target="_blank" class="btn btn-secondary" style="width: 100%; text-align: center; display: block;">Demander sur Messenger</a>
            </div>
          </div>
          {/* Item 3 */}
          <div class="product-card">
            <img src="/assets/product-maternity.png" alt="Robe maternité" class="product-image" />
            <div class="product-info">
              <span class="product-tag">Maternité</span>
              <h3 class="product-title">Robes et hauts de maternité</h3>
              <div class="product-price">Prix doux</div>
              <div class="product-status">Sur demande</div>
              <a href="https://m.me/" target="_blank" class="btn btn-secondary" style="width: 100%; text-align: center; display: block;">Demander sur Messenger</a>
            </div>
          </div>
        </div>
        <div class="text-center" style="margin-top: 48px;">
          <a href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20éléphants" target="_blank" class="btn btn-primary">Voir tout sur Facebook</a>
        </div>
      </div>
    </section>

    {/* Comment ça fonctionne */}
    <section id="fonctionnement" class="section how-it-works">
      <div class="container">
        <div class="section-header">
          <h2>Comment ça fonctionne ?</h2>
          <p>Un processus simple et sans tracas pour réserver vos trouvailles.</p>
        </div>
        <div class="steps">
          <div class="step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h3>Repérez vos coups de cœur</h3>
              <p>Vous voyez un article ou une catégorie qui vous intéresse sur notre site ou notre page Facebook.</p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h3>Écrivez-nous</h3>
              <p>Contactez la friperie via Messenger pour vérifier la disponibilité de l'article ou demander nos inventaires actuels.</p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h3>Confirmation et paiement</h3>
              <p>La boutique confirme avec vous et vous facture ou réserve l'article selon les modalités en vigueur.</p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">4</div>
            <div class="step-content">
              <h3>Ramassage ou livraison</h3>
              <p>Vous choisissez l'option qui vous convient le mieux selon les disponibilités !</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Livraison et ramassage */}
    <section id="livraison" class="section">
      <div class="container text-center">
        <div class="section-header">
          <h2>Livraison & Ramassage</h2>
          <p>Des options flexibles pour accommoder la vie de parents.</p>
        </div>
        <div class="features-grid" style="max-width: 800px; margin: 0 auto;">
          <div class="feature-card">
            <div class="feature-icon" style="background: var(--color-sage);">📍</div>
            <h3>Ramassage Local</h3>
            <p>Ramassage disponible dans la région de Repentigny / L'Épiphanie. Le point de ramassage exact vous sera confirmé lors de votre commande.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon" style="background: var(--color-pink);">📦</div>
            <h3>Livraison</h3>
            <p>Expédition disponible (via Machool) selon les modalités annoncées sur notre page. Contactez-nous pour connaître les frais applicables à votre commande.</p>
          </div>
        </div>
        <p style="margin-top: 32px; color: var(--color-text-light); font-size: 0.9rem;">* Les modalités peuvent varier, nous confirmerons tous les détails avec vous.</p>
      </div>
    </section>

    {/* VisionPME / Trust */}
    <section class="section trust">
      <div class="container">
        <div class="trust-content">
          <h2>Un projet d'ici</h2>
          <p>Nous sommes fiers de bâtir une friperie qui s'intègre dans la communauté. Vu dans le cadre du projet VisionPME, notre mission est de grandir avec vous et d'offrir une vraie valeur aux familles de la région.</p>
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section id="faq" class="section">
      <div class="container">
        <div class="section-header">
          <h2>Questions fréquentes</h2>
        </div>
        <div class="faq-list">
          <div class="faq-item">
            <div class="faq-question">Comment réserver un article ?</div>
            <div class="faq-answer">Il suffit de nous écrire sur Messenger avec la photo ou la description de l'article. S'il est disponible, nous le réserverons pour vous !</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">Est-ce que les articles sont disponibles en tout temps ?</div>
            <div class="faq-answer">Notre inventaire tourne rapidement. Les articles sont disponibles selon les arrivages. Écrivez-nous pour valider !</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">Où se fait le ramassage ?</div>
            <div class="faq-answer">Le ramassage se fait principalement dans la région de L'Épiphanie/Repentigny. L'adresse exacte vous sera fournie une fois la commande complétée.</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">Est-ce que vous avez des vêtements de maternité ?</div>
            <div class="faq-answer">Oui ! Nous tenons une belle sélection d'articles de maternité et d'allaitement, selon ce que nous recevons.</div>
          </div>
          <div class="faq-item">
            <div class="faq-question">Est-ce que je peux poser une question avant d'acheter ?</div>
            <div class="faq-answer">Absolument ! On est là pour vous aider, n'hésitez pas à nous envoyer un message.</div>
          </div>
        </div>
      </div>
    </section>
  </Layout>
)
