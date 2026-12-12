import Link from 'next/link';
import { Suspense } from 'react';
import { ContactChannels, SelectedContactChannels } from './ContactChannels';

export const metadata = { title: 'Contact Jane Wears' };

export default function Contact() {
  return (
    <main id="main" className="atelier-subpage contact-desk">
      <div className="atelier-frame contact-layout">
        <section aria-labelledby="contact-title">
          <span className="atelier-kicker">Contact Jane Wears</span>
          <h1 id="contact-title">Let’s talk <em>about your outfit.</em></h1>
          <p className="subpage-lead">Show Jane the look you have in mind. Discuss fabric, measurements, availability and pricing directly with the designer.</p>
          <Suspense fallback={<ContactChannels />}><SelectedContactChannels /></Suspense>
          <p className="contact-address">WhatsApp: 07080829134 · Email: Janetibukuk@gmail.com</p>
        </section>
        <aside className="contact-note" aria-labelledby="what-to-send">
          <span className="atelier-kicker">Before you message</span>
          <h2 id="what-to-send">Bring your <em>idea.</em></h2>
          <ul>
            <li>A photo or link you like</li>
            <li>Any fabric you already have</li>
            <li>The occasion and your preferred date</li>
          </ul>
          <Link href="/our-work" className="atelier-link">Find outfit inspiration</Link>
        </aside>
      </div>
    </main>
  );
}
