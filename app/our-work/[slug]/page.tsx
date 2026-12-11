import Link from 'next/link';
import { notFound } from 'next/navigation';
import { looks } from '../../data';
import { EmailActions } from '../../EmailActions';

const publicSite = 'https://jane-wear.vercel.app';
const ownerWhatsApp = '2347080829134';

export function generateStaticParams() {
  return looks.map(look => ({ slug: look.slug }));
}

export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const look = looks.find(item => item.slug === slug);
  if (!look) notFound();

  const reference = new URL('/our-work/' + encodeURIComponent(look.slug), publicSite).href;
  const message = `Hello Jane Wears! I saw the “${look.title}” inspiration style on your website (${reference}). Could we discuss a similar outfit and my fabric preferences?`;
  const whatsapp = new URL('https://wa.me/' + ownerWhatsApp);
  whatsapp.searchParams.set('text', message);
  const emailBody = [
    `Hello Jane Wears, I would like to discuss a similar style: ${look.title}.`,
    '',
    `Reference: ${reference}`,
    'I have fabric: ',
    'Preferred date: ',
  ].join('\n');

  return (
    <main id="main" className="detail section">
      <img src={look.image.startsWith('https://') ? look.image : '/images/' + look.image} alt={look.description} />
      <div>
        <Link className="text-link" href="/our-work">Back to lookbook</Link>
        <span className="eyebrow">{look.category}</span>
        <h1>{look.title}</h1>
        <p>{look.description}</p>
        <p className="notice">Style inspiration · Photography by {look.credit}. This is not a Jane Wears garment. Fabric specifications and additional photographs are not supplied.</p>
        <a className="button dark" href={whatsapp.href} target="_blank" rel="noopener noreferrer">Discuss This Style on WhatsApp ↗</a>
        <EmailActions subject={`Outfit inspiration: ${look.title}`} body={emailBody} />
      </div>
    </main>
  );
}
