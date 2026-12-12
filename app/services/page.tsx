import Link from 'next/link';
import { AtelierClosing } from '../AtelierSections';

export const metadata = { title: 'Services' };

const services = [
  { title: 'Fashion design', copy: 'Develop an idea into a silhouette. Explore proportion, print, neckline and sleeve details.', next: 'Try the cutting table', href: '/#cutting-table' },
  { title: 'Bespoke tailoring', copy: 'Discuss the cut and the cloth you have in mind, then agree on measurements and finishing details.', next: 'Ask about a garment', href: '/contact' },
  { title: 'Ankara & native attire', copy: 'Explore Nigerian prints and native styles for everyday wear or a special occasion.', next: 'See outfit inspiration', href: '/our-work' },
  { title: 'Fittings & refinement', copy: 'Speak with Jane about the fit you want. Alterations and appointment availability are confirmed after consultation.', next: 'Ask about a fitting', href: '/contact' },
];

export default function Services() {
  return (
    <main id="main">
      <div className="atelier-subpage services-page">
        <div className="atelier-frame">
          <header className="service-lead">
            <div>
              <span className="atelier-kicker">Jane Wears services</span>
              <h1>Made around <em>you.</em></h1>
            </div>
            <p className="subpage-lead">Design, tailoring and fitting for Nigerian outfits shaped around your cloth, your occasion and the way you want to wear them.</p>
          </header>
          <div className="service-list">
            {services.map(service => (
              <article key={service.title}>
                <h2>{service.title}</h2>
                <p>{service.copy}</p>
                <Link className="atelier-link" href={service.href}>{service.next}</Link>
              </article>
            ))}
          </div>
        </div>
      </div>
      <AtelierClosing />
    </main>
  );
}
