import Link from 'next/link';

const references = [
  { image: 'ankara', title: 'Make room for print.', category: 'Ankara Designs', credit: 'Skylight Views', alt: 'A blue leaf-print Ankara dress with a matching gele' },
  { image: 'native', title: 'Dress for ceremony.', category: 'Native Attire', credit: 'Matazu multimedia', alt: 'Turquoise native dress with a gele, veil and gold jewellery' },
  { image: 'occasion', title: 'Shape the occasion.', category: 'Occasion Wear', credit: 'Tochukwu Ekeh', alt: 'A warm orange printed dress with a white lace veil' },
];

export function InspirationEdit() {
  return (
    <section className="inspiration-edit" aria-labelledby="inspiration-title">
      <div className="atelier-frame">
        <div className="edit-heading" data-atelier-enter>
          <div>
            <span className="atelier-kicker">The lookbook</span>
            <h2 id="inspiration-title">An eye for <em>the details.</em></h2>
          </div>
          <p>Find a sleeve, print or skirt shape to discuss with Jane. Each photograph is credited style inspiration.</p>
        </div>
        <div className="edit-spread">
          {references.map((reference, index) => (
            <figure key={reference.category} data-atelier-enter={index}>
              <Link href={`/our-work?category=${encodeURIComponent(reference.category)}`} prefetch={false}>
                <div className="edit-image">
                  <img src={`/images/cutting-room/${reference.image}.webp`} alt={reference.alt} loading="lazy" decoding="async" />
                </div>
                <figcaption>
                  <span>{reference.category}</span>
                  <strong>{reference.title}</strong>
                  <small>Photo by {reference.credit}</small>
                </figcaption>
              </Link>
            </figure>
          ))}
        </div>
        <div className="edit-action" data-atelier-enter><Link className="atelier-button" href="/our-work">Browse the full lookbook</Link></div>
      </div>
    </section>
  );
}

const steps = [
  { title: 'Bring the occasion.', copy: 'Share what you’re dressing for, a photo you like, and the date you have in mind.', image: 'sketch', alt: 'Illustration of an Ankara dress design on paper' },
  { title: 'Talk fabric and fit.', copy: 'Tell Jane whether you have your own cloth. Discuss the cut, measurements and details you want.', image: 'cloth', alt: 'Illustration of Ankara cloth with tailoring tools' },
  { title: 'Agree the next steps.', copy: 'Confirm pricing, timing and any fitting arrangements directly with Jane before work begins.', image: 'form', alt: 'Illustration of how a printed dress takes shape when worn' },
];

export function FittingProcess() {
  return (
    <section className="fit-process" aria-labelledby="process-title">
      <div className="atelier-frame process-layout">
        <div className="process-heading" data-atelier-enter>
          <span className="atelier-kicker">From idea to fitting</span>
          <h2 id="process-title">How we make <em>it yours.</em></h2>
          <p>Three things to discuss before scissors meet cloth.</p>
          <Link className="atelier-link" href="/services">Explore tailoring services</Link>
        </div>
        <ol className="seam-steps">
          {steps.map(step => (
            <li className="seam-step" key={step.title} data-atelier-enter>
              <span className="seam-node" aria-hidden="true" />
              <div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
              <img src={`/images/cutting-room/${step.image}.webp`} alt={step.alt} loading="lazy" decoding="async" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AtelierClosing() {
  return (
    <section className="atelier-closing">
      <div className="atelier-frame">
        <h2 data-atelier-enter>What are you <em>dressing for?</em></h2>
        <div data-atelier-enter="1">
          <p>Bring a reference, a piece of fabric or an occasion you’re looking forward to.</p>
          <Link className="atelier-button atelier-button-light" href="/contact">Talk to Jane</Link>
        </div>
      </div>
    </section>
  );
}
