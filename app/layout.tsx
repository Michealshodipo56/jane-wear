import type { Metadata } from 'next';
import './styles.css';
import './atelier.css';
import { Header, Footer } from './ui';
const socialTitle = "Jane Wears | Bespoke Nigerian Fashion";
const socialDescription = "Explore bespoke Nigerian fashion, from Ankara and native wear to outfits made for special occasions.";
const socialImage = {
  url: "https://jane-wear.vercel.app/social-preview.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Jane Wears: Tailored to belong. A model wearing a flowing patterned Ankara gown.",
};

export const metadata: Metadata = {
  title: { default: "Jane Wears — The Living Atelier", template: "%s | Jane Wears" },
  description: "Nigerian fashion design and bespoke tailoring. Designed to express. Tailored to belong.",
  openGraph: {
    type: "website",
    siteName: "Jane Wears",
    url: "https://jane-wear.vercel.app/",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
};

export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/>{children}<Footer/></body></html> }
