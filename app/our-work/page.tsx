import { Gallery } from '../Gallery';
import { AtelierClosing } from '../AtelierSections';

export const metadata = { title: 'Our Work' };

export default function Work() {
  return (
    <main id="main">
      <div className="atelier-subpage">
        <div className="atelier-frame">
          <header className="service-lead lookbook-lead">
            <div>
              <span className="atelier-kicker">The lookbook</span>
              <h1>Find a look <em>to make your own.</em></h1>
            </div>
            <div>
              <p className="subpage-lead">Explore Nigerian outfit references, then discuss a silhouette or detail you love with Jane.</p>
              <p className="lookbook-credit">Style inspiration by independent photographers.</p>
            </div>
          </header>
          <Gallery />
        </div>
      </div>
      <AtelierClosing />
    </main>
  );
}
