'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { EmailActions } from '../EmailActions';
import { outfitWhatsApp, readSelection, selectionQuery, type AtelierSelection } from '../atelier';

export function ContactChannels({ selection }: { selection?: AtelierSelection }) {
  const description = selection && `${selection.silhouette.name} · ${selection.fabric.name}`;
  const message = selection
    ? `Hello Jane Wears! I tried the ${selection.silhouette.name} with the ${selection.fabric.name} direction at your cutting table. Could we discuss a similar outfit and the fabric, fit and pricing?`
    : 'Hello Jane Wears! I would like to discuss a clothing design or tailoring service.';

  return (
    <>
      {selection && (
        <div className="contact-selection">
          <div><span>Your cutting table selection</span><strong>{description}</strong></div>
          <Link className="atelier-link" href={`/?${selectionQuery(selection)}#cutting-table`}>Edit your idea</Link>
        </div>
      )}
      <div className="contact-channels">
        <a className="atelier-button" href={outfitWhatsApp(message)} target="_blank" rel="noopener noreferrer">Open WhatsApp draft</a>
        <EmailActions subject={description ? `Jane Wears outfit idea — ${description}` : 'Jane Wears — Clothing and tailoring inquiry'} body={message} />
      </div>
    </>
  );
}

export function SelectedContactChannels() {
  return <ContactChannels selection={readSelection(useSearchParams())} />;
}
