'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { categories, looks } from './data';

const audiences = [
  { value: 'Women', label: 'Women' },
  { value: 'Men', label: 'Men' },
  { value: 'All', label: 'All styles' },
] as const;

export function Gallery() {
  const [filter, setFilter] = useState('All');
  const [audience, setAudience] = useState<(typeof audiences)[number]['value']>('Women');
  const [query, setQuery] = useState('');

  useEffect(() => {
    function restoreCategory() {
      const category = new URLSearchParams(location.search).get('category');
      const knownCategory = category && categories.includes(category) ? category : 'All';
      setFilter(knownCategory);
      setAudience(knownCategory.startsWith("Men's") ? 'Men' : 'Women');
    }
    restoreCategory();
    addEventListener('popstate', restoreCategory);
    return () => removeEventListener('popstate', restoreCategory);
  }, []);

  const search = query.trim().toLowerCase();
  const available = looks.filter(look => audience === 'All' || look.audience === audience);
  const groups = categories.filter(category => available.some(look => look.category === category));
  const matching = available.filter(look =>
    (filter === 'All' || look.category === filter) &&
    (!search || [look.title, look.category, look.description].some(value => value.toLowerCase().includes(search))),
  );

  return (
    <>
      <div className="lookbook-tools">
        <div className="edition-selector" role="group" aria-label="Browse outfit inspiration">
          {audiences.map(item => (
            <button key={item.value} type="button" aria-pressed={audience === item.value} onClick={() => {
              setAudience(item.value);
              setFilter('All');
            }}>{item.label}</button>
          ))}
        </div>
        <label className="inspiration-filter">Style
          <select value={filter} onChange={event => setFilter(event.currentTarget.value)}>
            <option value="All">All categories</option>
            {groups.map(category => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label className="inspiration-filter">Find a style
          <input type="search" value={query} onChange={event => setQuery(event.currentTarget.value)}
            placeholder="Try lace or boubou" autoComplete="off" />
        </label>
      </div>
      <p className="lookbook-result" role="status">{matching.length} {matching.length === 1 ? 'look' : 'looks'}</p>
      {matching.length ? (
        <div className="reference-grid">
          {matching.map(look => (
            <Link key={look.slug} className="reference-look" href={`/our-work/${look.slug}`} prefetch={false}>
              <div className="reference-image">
                <img src={look.image.startsWith('https://') ? look.image : `/images/${look.image}`}
                  alt={look.description} loading="lazy" decoding="async" />
              </div>
              <span>{look.category}</span>
              <h2>{look.title}</h2>
            </Link>
          ))}
        </div>
      ) : (
        <div className="gallery-empty">
          <h2>No looks found.</h2>
          <p>Try a different search or start again with all styles.</p>
          <button className="atelier-button" type="button" onClick={() => {
            setQuery('');
            setFilter('All');
            setAudience('All');
          }}>Show all looks</button>
        </div>
      )}
    </>
  );
}
