import { Layout } from './components/Layout'

const categories = ['Tous', 'Bébés', 'Enfants', 'Maternité', 'Accessoires']

const photos = Array.from({ length: 40 }, (_, i) => {
  const num = (i + 1).toString().padStart(3, '0')
  const tag = i % 7 === 0 ? 'Accessoires' : i % 5 === 0 ? 'Maternité' : i % 3 === 0 ? 'Bébés' : 'Enfants'

  return {
    src: `/assets/photos/photo_${num}.jpg`,
    tag,
    alt: `Trouvaille de seconde main pour ${tag.toLowerCase()} - photo ${i + 1}`,
  }
})

const heroTiles = [
  {
    src: '/assets/photos/photo_005.jpg',
    className: 'tile-large',
    label: 'Lot de saison',
    detail: 'Bébés · Enfants',
    price: 'Prix doux',
  },
  {
    src: '/assets/photos/photo_022.jpg',
    className: 'tile-tall',
    label: 'Essentiels mini',
    detail: '0-24 mois',
    price: 'À confirmer',
  },
  {
    src: '/assets/photos/photo_001.jpg',
    className: 'tile-square',
    label: 'Petites trouvailles',
    detail: 'Arrivages rapides',
  },
  {
    src: '/assets/photos/photo_030.jpg',
    className: 'tile-wide',
    label: 'Morceau chouchou',
    detail: 'Maternité',
    price: 'Disponible',
  },
  {
    src: '/assets/photos/photo_039.jpg',
    className: 'tile-shop',
    label: 'Ramassage local',
    detail: 'Repentigny',
  },
]

export const Home = () => {
  return (
    <Layout>
      <section class="hero showroom" id="accueil" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="location-pill">
            <span aria-hidden="true">⌖</span>
            Repentigny, Québec
          </p>
          <h1 id="hero-title">
            Des vêtements qui ont déjà une histoire.
            <span>Prêts pour la vôtre.</span>
          </h1>
          <p class="category-line">Bébés · Enfants · Maternité</p>

          <div class="trust-row" aria-label="Avantages de la friperie">
            <div>
              <span class="trust-icon">⌕</span>
              <strong>Sélection inspectée</strong>
            </div>
            <div>
              <span class="trust-icon">♡</span>
              <strong>Prix doux</strong>
            </div>
            <div>
              <span class="trust-icon">⌂</span>
              <strong>Ramassage local</strong>
            </div>
          </div>

          <div class="hero-actions" aria-label="Actions principales">
            <a class="btn btn-primary" href="#trouvailles">Voir les trouvailles <span aria-hidden="true">→</span></a>
            <a class="btn btn-secondary" href="#fonctionnement">Comment acheter</a>
          </div>
        </div>

        <div class="hero-gallery" aria-label="Aperçu visuel des trouvailles">
          {heroTiles.map((item, index) => (
            <article class={`hero-tile ${item.className}`}>
              <img src={item.src} alt={item.label} />
              <div class={`paper-tag tag-${index + 1}`}>
                <span>{item.label}</span>
                <small>{item.detail}</small>
                {item.price && <strong>{item.price}</strong>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section class="buying-strip" id="fonctionnement" aria-labelledby="process-title">
        <h2 id="process-title">Comment acheter</h2>
        <ol class="buying-steps">
          <li>
            <span class="step-number">1</span>
            <div class="round-icon">⌕</div>
            <div>
              <h3>Découvrez</h3>
              <p>Parcourez les nouveautés et repérez les pièces qui vous intéressent.</p>
            </div>
          </li>
          <li>
            <span class="step-number">2</span>
            <div class="round-icon">♡</div>
            <div>
              <h3>Réservez par message</h3>
              <p>Envoyez la photo sur Facebook ou Messenger. On confirme l’état, le prix et la disponibilité.</p>
            </div>
          </li>
          <li>
            <span class="step-number">3</span>
            <div class="round-icon">⌂</div>
            <div>
              <h3>Récupérez localement</h3>
              <p>Ramassage sur rendez-vous dans le secteur de Repentigny. Simple et pratique.</p>
            </div>
          </li>
        </ol>
      </section>

      <section class="section intro" id="histoire" aria-labelledby="story-title">
        <div class="intro-card">
          <img src="/assets/logo.png" alt="" loading="lazy" />
          <div>
            <p class="eyebrow">Friperie familiale</p>
            <h2 id="story-title">Une boutique locale qui grandit avec vos minis.</h2>
            <p>
              Les enfants changent de grandeur à une vitesse folle. Ici, les vêtements et articles utiles trouvent une nouvelle famille, sans compliquer la vie des parents.
            </p>
          </div>
        </div>
      </section>

      <section class="section finds" id="trouvailles" aria-labelledby="finds-title">
        <div class="finds-head">
          <div>
            <p class="eyebrow">Nouveautés</p>
            <h2 id="finds-title">La vitrine des petites trouvailles.</h2>
            <p>Inventaire vivant: les pièces peuvent partir vite. Cliquez une photo pour l’agrandir, puis écrivez-nous pour réserver.</p>
          </div>
          <div class="filter-bar" aria-label="Filtrer les trouvailles">
            {categories.map((category, index) => (
              <button class={`filter-chip ${index === 0 ? 'is-active' : ''}`} type="button" data-filter={category}>
                {category}
              </button>
            ))}
          </div>
        </div>

        <div class="gallery-grid">
          {photos.map((photo, index) => (
            <button class={`gallery-item size-${(index % 7) + 1}`} type="button" data-tag={photo.tag} data-src={photo.src} aria-label={`Agrandir ${photo.alt}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span>{photo.tag}</span>
            </button>
          ))}
        </div>
      </section>

      <section class="section visit" id="visite" aria-labelledby="visit-title">
        <div class="visit-panel">
          <div>
            <p class="eyebrow">Sans panier en ligne</p>
            <h2 id="visit-title">On garde ça humain: un message, une confirmation, un ramassage.</h2>
            <p>
              Pas de checkout impersonnel. On confirme chaque demande avec vous pour éviter les déceptions et coordonner le bon moment pour passer.
            </p>
          </div>
          <div class="visit-actions">
            <a class="btn btn-primary" href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20%C3%A9l%C3%A9phants" target="_blank" rel="noopener noreferrer">Écrire à la boutique</a>
            <a class="btn btn-secondary" href="#trouvailles">Revoir les nouveautés</a>
          </div>
        </div>
      </section>

      <section class="section compliance" id="confidentialite" aria-labelledby="privacy-title">
        <div class="compliance-grid">
          <div>
            <p class="eyebrow">Confiance</p>
            <h2 id="privacy-title">Clair, local et respectueux de votre vie privée.</h2>
          </div>
          <div class="policy-list">
            <p>Ce site ne contient pas de paiement en ligne, de compte client, de panier ni de formulaire.</p>
            <p>Les demandes se font par Facebook ou Messenger; leurs politiques s’appliquent quand vous quittez ce site.</p>
            <p>Le contenu public est en français pour servir les familles du Québec.</p>
          </div>
        </div>
      </section>

      <div class="lightbox" aria-hidden="true" role="dialog" aria-label="Aperçu de la trouvaille">
        <button class="lightbox-close" type="button" aria-label="Fermer">×</button>
        <img src="/assets/photos/photo_001.jpg" alt="" />
        <a class="btn btn-primary" href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20%C3%A9l%C3%A9phants" target="_blank" rel="noopener noreferrer">Demander cette trouvaille</a>
      </div>
    </Layout>
  )
}
