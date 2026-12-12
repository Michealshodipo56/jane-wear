import Link from 'next/link';
import { notFound } from 'next/navigation';
import { looks } from '../../data';
import { EmailActions } from '../../EmailActions';
import { outfitWhatsApp } from '../../atelier';

const publicSite = 'https://jane-wear.vercel.app';

export function generateStaticParams() {
  return looks.map(look => ({ slug: look.slug }));
}

export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const look = looks.find(item => item.slug === slug);
  if (!look) notFound();

  const reference = new URL('/our-work/' + encodeURIComponent(look.slug), publicSite).href;
  const message = `Hello Jane Wears! I saw the “${look.title}” inspiration style on your website (${reference}). Could we discuss a similar outfit and my fabric preferences?`;
  const emailBody = [
    `Hello Jane Wears, I would like to discuss a similar style: ${look.title}.`,
    '',
    `Reference: ${reference}`,
    'I have fabric: ',
    'Preferred date: ',
  ].join('\n');

  return (
    <main id="main" className="atelier-subpage reference-detail">
      <div className="atelier-frame reference-detail-layout">
        <img src={look.image.startsWith('https://') ? look.image : '/images/' + look.image} alt={look.description} />
        <div>
          <Link className="atelier-link" href="/our-work">Back to lookbook</Link>
          <span className="atelier-kicker">{look.category}</span>
          <h1>{look.title}</h1>
          <p>{look.description}</p>
          <p className="notice">Style inspiration · Photography by {look.credit}.</p>
          <a className="atelier-button" href={outfitWhatsApp(message)} target="_blank" rel="noopener noreferrer">
            Discuss this style on WhatsApp
          </a>
          <EmailActions subject={`Outfit inspiration: ${look.title}`} body={emailBody} />
        </div>
      </div>
    </main>
  );
}
