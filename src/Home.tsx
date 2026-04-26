import { Layout } from './components/Layout'

const photos = Array.from({ length: 40 }, (_, i) => {
  const num = (i + 1).toString().padStart(3, '0')
  return {
    src: `/assets/photos/photo_${num}.jpg`,
    tag: i % 5 === 0 ? 'Maternité' : i % 3 === 0 ? 'Bébé' : 'Enfants',
    alt: `Article de seconde main pour famille - photo ${i + 1}`,
  }
})

const featuredPhotos = [
  { src: '/assets/photos/photo_005.jpg', label: 'Manteau doux', meta: '3-6 mois' },
  { src: '/assets/photos/photo_022.jpg', label: 'Lot coordonné', meta: 'Enfants' },
  { src: '/assets/photos/photo_030.jpg', label: 'Coup de coeur', meta: 'Maternité' },
  { src: '/assets/photos/photo_039.jpg', label: 'Mini essentiel', meta: 'Bébé' },
]

export const Home = () => {
  return (
    <Layout>
      <section class="hero" id="accueil" aria-labelledby="hero-title">
        <div class="hero-shell">
          <div class="hero-copy reveal">
            <p class="eyebrow">Friperie locale pour familles à Repentigny</p>
            <h1 id="hero-title">
              Des vêtements qui ont déjà une histoire.
              <span>Prêts pour la vôtre.</span>
            </h1>
            <p class="hero-lede">
              Une sélection de seconde main pour bébés, enfants et maternité, inspectée avec soin pour aider les parents à acheter mieux, moins cher et plus local.
            </p>
            <div class="hero-actions" aria-label="Actions principales">
              <a class="btn btn-primary" href="#trouvailles">Voir les trouvailles</a>
              <a class="btn btn-secondary" href="#fonctionnement">Comment acheter</a>
            </div>
            <dl class="hero-facts" aria-label="Points forts de la boutique">
              <div>
                <dt>Bébés</dt>
                <dd>Naissance à petits pas</dd>
              </div>
              <div>
                <dt>Enfants</dt>
                <dd>Pièces propres et pratiques</dd>
              </div>
              <div>
                <dt>Maternite</dt>
                <dd>Confort pour futures mamans</dd>
              </div>
            </dl>
          </div>

          <div class="product-wall reveal delay-1" aria-label="Apercu de trouvailles en boutique">
            <div class="wall-note">Repentigny, Québec</div>
            {featuredPhotos.map((item, index) => (
              <article class={`product-tile tile-${index + 1}`}>
                <img src={item.src} alt={item.label} />
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.meta}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div class="quick-band" aria-label="Resume du fonctionnement">
          <a href="#qualite"><span>01</span>Sélection inspectée</a>
          <a href="#trouvailles"><span>02</span>Prix doux</a>
          <a href="#visite"><span>03</span>Ramassage local</a>
        </div>
      </section>

      <section class="section story" id="histoire" aria-labelledby="story-title">
        <div class="split-layout">
          <div class="story-media reveal">
              <img src="/assets/hero.png" alt="Articles doux pour enfants et familles" loading="lazy" />
            <p>Une friperie pensée pour les vrais rythmes de famille: les poussées de croissance, les saisons qui changent et les budgets qui respirent.</p>
          </div>
          <div class="story-copy reveal delay-1">
            <p class="eyebrow">Bébés · Enfants · Maternité</p>
            <h2 id="story-title">Une boutique de quartier, avec l'oeil d'un parent.</h2>
            <p>
              Les minis grandissent vite. La Friperie les minis éléphants donne une seconde vie aux vêtements et articles utiles, sans demander aux familles de choisir entre qualité, budget et conscience écologique.
            </p>
            <p>
              Chaque trouvaille est présentée simplement: vous voyez ce qui est disponible, vous nous écrivez, on valide l'article, puis on coordonne le ramassage local ou l'expédition lorsque possible.
            </p>
          </div>
        </div>
      </section>

      <section class="section quality" id="qualite" aria-labelledby="quality-title">
        <div class="section-kicker">Pourquoi les parents reviennent</div>
        <h2 id="quality-title">Tout ce qui rassure avant de se déplacer.</h2>
        <div class="quality-grid">
          <article>
            <span aria-hidden="true">✓</span>
            <h3>Articles vérifiés</h3>
            <p>Les pièces sont triées pour la propreté, l'état général et l'utilité au quotidien.</p>
          </article>
          <article>
            <span aria-hidden="true">$</span>
            <h3>Prix accessibles</h3>
            <p>Une alternative locale pour habiller les enfants sans faire exploser le budget familial.</p>
          </article>
          <article>
            <span aria-hidden="true">↻</span>
            <h3>Inventaire vivant</h3>
            <p>Les trouvailles changent souvent. Le meilleur réflexe reste de demander la disponibilité.</p>
          </article>
          <article>
            <span aria-hidden="true">⌂</span>
            <h3>Près de chez vous</h3>
            <p>Service local dans le secteur de Repentigny avec coordination simple par message.</p>
          </article>
        </div>
      </section>

      <section class="section finds" id="trouvailles" aria-labelledby="finds-title">
        <div class="finds-head">
          <div>
            <p class="eyebrow">Aperçu de l'inventaire</p>
            <h2 id="finds-title">Des morceaux qui partent vite, classés pour scanner vite.</h2>
          </div>
          <div class="filter-bar" aria-label="Filtrer les trouvailles">
            <button class="filter-chip is-active" type="button" data-filter="Tous">Tous</button>
            <button class="filter-chip" type="button" data-filter="Bébé">Bébé</button>
            <button class="filter-chip" type="button" data-filter="Enfants">Enfants</button>
            <button class="filter-chip" type="button" data-filter="Maternité">Maternité</button>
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

      <section class="section process" id="fonctionnement" aria-labelledby="process-title">
        <div class="process-card">
          <div>
            <p class="eyebrow">Comment ça marche</p>
            <h2 id="process-title">Simple, humain, sans panier compliqué.</h2>
            <p>
              Le site est votre vitrine. La réservation se fait par message afin de confirmer l'article, l'état, le prix et la meilleure façon de récupérer votre commande.
            </p>
          </div>
          <ol class="process-steps">
            <li>
              <span>1</span>
              <strong>Repérez vos coups de coeur</strong>
              <p>Parcourez la galerie et notez les photos qui vous intéressent.</p>
            </li>
            <li>
              <span>2</span>
              <strong>Écrivez-nous</strong>
              <p>Envoyez la photo sur Messenger ou Facebook pour confirmer la disponibilité.</p>
            </li>
            <li>
              <span>3</span>
              <strong>Récupérez localement</strong>
              <p>On coordonne le ramassage dans le secteur de Repentigny ou l'expédition lorsque possible.</p>
            </li>
          </ol>
        </div>
      </section>

      <section class="section visit" id="visite" aria-labelledby="visit-title">
        <div class="visit-panel">
          <div>
            <p class="eyebrow">Avant la visite</p>
            <h2 id="visit-title">Un petit message, et on vous guide.</h2>
            <p>
              Pour éviter les déplacements inutiles, confirmez toujours la disponibilité, les heures et les détails de ramassage avant de passer. Les informations finales sont partagées directement avec vous par message.
            </p>
          </div>
          <div class="visit-actions">
            <a class="btn btn-primary" href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20%C3%A9l%C3%A9phants" target="_blank" rel="noopener noreferrer">Ouvrir Facebook</a>
            <a class="btn btn-secondary" href="#trouvailles">Revoir la galerie</a>
          </div>
        </div>
      </section>

      <section class="section compliance" id="confidentialite" aria-labelledby="privacy-title">
        <div class="compliance-grid">
          <div>
            <p class="eyebrow">Confidentialité et confiance</p>
            <h2 id="privacy-title">Clair, sobre et respectueux de votre vie privée.</h2>
          </div>
          <div class="policy-list">
            <p>Ce site ne contient pas de formulaire, de compte client, de paiement en ligne, de pixel publicitaire ni de témoins de profilage.</p>
            <p>Les demandes se font sur Facebook ou Messenger; leurs propres politiques s'appliquent lorsque vous quittez ce site.</p>
            <p>Les communications commerciales doivent rester basées sur votre consentement et inclure un moyen de vous désabonner si une infolettre est ajoutée plus tard.</p>
            <p>Le contenu public est en français pour servir les familles du Québec.</p>
          </div>
        </div>
      </section>

      <div class="lightbox" aria-hidden="true" role="dialog" aria-label="Apercu de la trouvaille">
        <button class="lightbox-close" type="button" aria-label="Fermer">×</button>
        <img src="/assets/photos/photo_001.jpg" alt="" />
        <a class="btn btn-primary" href="https://www.facebook.com/search/top?q=Friperie%20les%20minis%20%C3%A9l%C3%A9phants" target="_blank" rel="noopener noreferrer">Demander cette trouvaille</a>
      </div>
    </Layout>
  )
}
