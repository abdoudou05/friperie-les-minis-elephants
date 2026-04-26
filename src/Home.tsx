import { Layout } from './components/Layout'
import { html } from 'hono/html'

export const Home = () => {
  // Generate array for the 40 photos
  const photos = Array.from({ length: 40 }, (_, i) => {
    const num = (i + 1).toString().padStart(3, '0');
    return `/assets/photos/photo_${num}.jpg`;
  });

  return (
    <Layout>
      {/* Premium Hero Section */}
      <section class="hero">
        <div class="container hero-grid">
          <div class="hero-content animate-on-scroll">
            <span class="badge">Boutique de seconde main écoresponsable</span>
            <h1>Habiller vos minis n'a jamais été aussi <span>doux</span>.</h1>
            <p>Une friperie chaleureuse et locale pour bébés, enfants et maternité, située au cœur de Repentigny et L'Épiphanie.</p>
            <div class="hero-buttons">
              <a href="#galerie" class="btn btn-primary">Découvrir les trésors</a>
              <a href="#histoire" class="btn btn-secondary">Notre mission</a>
            </div>
          </div>
          <div class="hero-collage animate-on-scroll delay-2">
            <img src="/assets/photos/photo_005.jpg" alt="Vêtements" class="organic-img img-1" />
            <img src="/assets/photos/photo_014.jpg" alt="Accessoires" class="organic-img img-2" />
            <img src="/assets/photos/photo_022.jpg" alt="Détail" class="organic-img img-3" />
          </div>
        </div>
      </section>

      {/* Story / About Section */}
      <section id="histoire" class="section story">
        <div class="container">
          <div class="story-grid">
            <div class="story-image animate-on-scroll">
              <img src="/assets/photos/photo_030.jpg" alt="Boutique les minis éléphants" />
            </div>
            <div class="story-text animate-on-scroll delay-1">
              <h2>Plus qu'une friperie, une histoire de famille.</h2>
              <p>Chaque enfant grandit à son rythme, étape par étape, comme un petit éléphant. Mais on le sait tous : ils grandissent incroyablement vite ! C'est ainsi qu'est née la <strong>Friperie les minis éléphants</strong>.</p>
              <p>Notre mission ? Offrir aux familles de Repentigny, L'Épiphanie et des environs une sélection soigneuse de vêtements et d'articles de seconde main d'une propreté irréprochable.</p>
              <p>On croit fermement qu'il est possible d'être écoresponsable et d'économiser, tout en offrant ce qu'il y a de plus beau pour nos enfants et pour les futures mamans. Un projet communautaire, humain, et fait avec le cœur.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section class="features">
        <div class="container">
          <div class="features-grid">
            <div class="feature-card animate-on-scroll">
              <div class="feature-icon">✨</div>
              <h3>Sélection soignée</h3>
              <p>Des articles de seconde main propres, inspectés et présentés comme en boutique. Que du beau et du bon.</p>
            </div>
            <div class="feature-card animate-on-scroll delay-1">
              <div class="feature-icon">💰</div>
              <h3>Prix accessibles</h3>
              <p>Habiller les enfants coûte cher. Nous offrons une alternative abordable pour alléger le budget familial.</p>
            </div>
            <div class="feature-card animate-on-scroll delay-2">
              <div class="feature-icon">🌱</div>
              <h3>Écoresponsable</h3>
              <p>Donner une deuxième vie aux vêtements est un choix logique et d'avenir pour la planète.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Masonry Gallery */}
      <section id="galerie" class="section gallery">
        <div class="container">
          <div class="section-header animate-on-scroll">
            <h2>Nos dernières trouvailles</h2>
            <p>Voici un aperçu de ce qui vous attend. Notre inventaire tourne très rapidement. Voyez un coup de cœur ? Écrivez-nous !</p>
          </div>
          
          <div class="masonry-grid">
            {photos.map((photo, index) => (
              <div class="masonry-item animate-on-scroll" style={`transition-delay: ${(index % 4) * 0.1}s`}>
                <img src={photo} alt="Article de la friperie" loading="lazy" />
                <div class="masonry-overlay">
                  <span>Demander sur Messenger</span>
                </div>
              </div>
            ))}
          </div>

          <div class="text-center" style="margin-top: 60px;">
            <a href="https://m.me/" target="_blank" class="btn btn-primary animate-on-scroll">Contacter pour réserver</a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="fonctionnement" class="section how-it-works">
        <div class="container">
          <div class="section-header animate-on-scroll">
            <h2>Comment magasiner avec nous ?</h2>
            <p>Un fonctionnement simple, humain et flexible pour les parents occupés.</p>
          </div>
          
          <div class="steps">
            <div class="step animate-on-scroll">
              <div class="step-number">1</div>
              <div class="step-content">
                <h3>Repérez vos coups de cœur</h3>
                <p>Dans notre galerie ci-dessus ou sur notre page Facebook, trouvez ce qui vous plaît pour bébé, enfant ou maternité.</p>
              </div>
            </div>
            <div class="step animate-on-scroll">
              <div class="step-number">2</div>
              <div class="step-content">
                <h3>Contactez-nous sur Messenger</h3>
                <p>Envoyez-nous la photo ou la description. On jase, on valide la disponibilité et on réserve vos trouvailles.</p>
              </div>
            </div>
            <div class="step animate-on-scroll">
              <div class="step-number">3</div>
              <div class="step-content">
                <h3>Ramassage ou livraison</h3>
                <p>Ramassez localement (Repentigny/L'Épiphanie) ou profitez de notre service d'expédition. Facile et sans tracas !</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  )
}
