import Link from 'next/link';
import { TailorTape } from './TailorTape';
import { MotionRoot, Hero } from './ui';
import { CuttingTable } from './CuttingTable';
import { AtelierClosing, FittingProcess, InspirationEdit } from './AtelierSections';

export default function Home() {
  return (
    <main id="main">
      <MotionRoot>
        <Hero />
        <TailorTape />
        <section className="intro section">
          <div className="intro-photo" data-atelier-enter>
            <img src="/images/atelier-workspace.jpg" alt="Fashion atelier workspace with a dress form, sewing machine, sketches, and fabric swatches, photographed by Michael Burrows" />
            <span className="photo-caption">THE LIVING ATELIER · STYLE INSPIRATION</span>
          </div>
          <div className="intro-copy" data-atelier-enter="1">
            <span className="eyebrow">
              <svg className="atelier-needle" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M2 46 38.6 5.7C41.8 2.2 44.6 1.4 46 3s.1 4.3-3.4 7.4L2 46zm37.6-36.1 3.6-4.5c.7-.8 1.4-1.1 1.7-.7s0 1.1-.8 1.8l-4.5 3.4z"
                />
              </svg>
              WELCOME TO THE ATELIER
            </span>
            <h2>Every stitch<br />tells <em>a story.</em></h2>
            <p>At Jane Wears, fashion begins with an idea and comes to life through thoughtful design, careful craftsmanship, and a personal approach to every garment.</p>
            <p>From expressive Ankara pieces to beautifully tailored native attire, every creation is an opportunity to make something uniquely yours.</p>
            <Link className="text-link" href="/services">Explore our services <span aria-hidden="true">→</span></Link>
          </div>
        </section>
        <CuttingTable />
        <InspirationEdit />
        <FittingProcess />
        <AtelierClosing />
      </MotionRoot>
    </main>
  );
}
