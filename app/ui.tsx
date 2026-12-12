'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export function Header(){const [open,setOpen]=useState(false);const path=usePathname();useEffect(()=>setOpen(false),[path]);return <header className="header"><Link className="logo" href="/"><img src="/jane-wears-mark.svg?v=2" alt="" className="logo-mark" width={46} height={46}/>JANE WEARS<span>THE LIVING ATELIER</span></Link><button className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button><nav id="navigation" className={open?'open':''} aria-label="Main navigation">{[['/','Home'],['/our-work','Our Work'],['/services','Services'],['/contact','Contact']].map(([href,label])=><Link key={href} href={href} aria-current={path===href?'page':undefined}>{label}</Link>)}</nav><Link className="nav-cta" href="/contact">Discuss an Outfit <span>↗</span></Link></header>}
export function Footer(){return <footer><div className="footer-top"><Link className="logo" href="/"><img src="/jane-wears-mark.svg?v=2" alt="" className="logo-mark" width={46} height={46}/>JANE WEARS<span>DESIGNED TO EXPRESS. TAILORED TO BELONG.</span></Link><p>A Nigerian fashion studio.<br/>Bespoke design and tailoring.</p><div><Link href="/#cutting-table">The cutting table</Link><Link href="/our-work">Our Work</Link><Link href="/services">Services</Link></div><div><Link href="/contact">Contact Jane</Link><a href="https://wa.me/2347080829134">WhatsApp: 07080829134</a><Link href="/contact">Email: Janetibukuk@gmail.com</Link></div></div><div className="footer-bottom"><span suppressHydrationWarning>© {new Date().getFullYear()} Jane Wears</span><span>Hero: AI editorial concept. Lookbook: credited style inspiration.</span></div></footer>}
export function MotionRoot({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(root);
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-wordmark', { y: 50, opacity: 0, duration: 1.3, ease: 'power3.out' });
      gsap.from('.hero-model', { opacity: 0, y: 24, duration: 1.2, delay: .15 });
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
        gsap.from(element, {
          y: 30, opacity: 0, duration: .85,
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        });
      });

      root.querySelectorAll<HTMLElement>('[data-atelier-enter]').forEach(element => {
        gsap.from(element, {
          y: 38, opacity: .24, duration: .9, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 89%', once: true },
        });
      });

      root.querySelectorAll<HTMLElement>('[data-atelier-photo]').forEach(element => {
        gsap.fromTo(element,
          { clipPath: 'inset(0 0 24% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          },
        );
      });

      const board = root.querySelector<HTMLElement>('.cutting-board');
      if (board) {
        gsap.fromTo(board,
          { '--cloth-spread': '20%' },
          {
            '--cloth-spread': '100%', ease: 'none',
            scrollTrigger: { trigger: board, start: 'top 86%', end: 'center 40%', scrub: true },
          },
        );
      }
    });

    return () => motion.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
export function Hero(){const ref=useRef<HTMLElement>(null);return <section className="hero" ref={ref} onPointerMove={e=>{if(!matchMedia('(min-width: 1000px) and (prefers-reduced-motion: no-preference)').matches)return;ref.current?.style.setProperty('--drift',`${(e.clientX/innerWidth-.5)*8}px`)}} onPointerLeave={()=>ref.current?.style.setProperty('--drift','0px')}><div className="hero-topline"><span>FASHION DESIGN & BESPOKE TAILORING</span><span>ROOTED IN CULTURE. MADE FOR YOU.</span></div><h1 className="hero-wordmark">JANE WEARS</h1><picture><source media="(max-width: 599px)" type="image/webp" srcSet="/images/hero-model-phone.webp"/><img className="hero-model" src="/images/hero-model-v2.png" alt="Editorial concept: a Nigerian model in a patterned Ankara gown" fetchPriority="high"/></picture><div className="hero-copy"><span className="eyebrow">THE LIVING ATELIER</span><h2>Designed to express.<br/><em>Tailored to belong.</em></h2><Link className="button dark" href="/our-work">Explore Our Work <span>↗</span></Link><Link className="text-link" href="/contact">Discuss Your Look</Link></div><div className="hero-note"><span>AN EXPRESSION<br/>OF YOUR OWN.</span><p>Thoughtfully designed.<br/>Beautifully made.<br/>Unmistakably you.</p></div><div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="thin-line"/><span>EDITORIAL CONCEPT</span></div></section>}
