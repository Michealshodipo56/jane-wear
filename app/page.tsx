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
        <section className="intro section"><div className="intro-photo" data-reveal><img src="/images/atelier-workspace.jpg" alt="Fashion atelier workspace with a dress form, sewing machine, sketches, and fabric swatches, photographed by Michael Burrows"/><span className="photo-caption">THE LIVING ATELIER · STYLE INSPIRATION</span></div><div className="intro-copy" data-reveal><span className="eyebrow">WELCOME TO THE ATELIER</span><h2>Every stitch<br/>tells <em>a story.</em></h2><p>At Jane Wears, fashion begins with an idea and comes to life through thoughtful design, careful craftsmanship, and a personal approach to every garment.</p><p>From expressive Ankara pieces to beautifully tailored native attire, every creation is an opportunity to make something uniquely yours.</p><Link className="text-link" href="/services">Explore our services ↗</Link><div className="seam"/></div></section>
        <CuttingTable />
        <InspirationEdit />
        <FittingProcess />
        <AtelierClosing />
      </MotionRoot>
    </main>
  );
}
