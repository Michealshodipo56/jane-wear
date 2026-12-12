export const silhouettes = [
  { id: 'a-line', name: 'A-line dress' },
  { id: 'two-piece', name: 'Skirt & blouse' },
  { id: 'boubou', name: 'Boubou' },
] as const;

export const fabrics = [
  { id: 'indigo', name: 'Indigo resist' },
  { id: 'ochre', name: 'Ochre print' },
  { id: 'plum', name: 'Deep plum' },
] as const;

export type AtelierSelection = {
  silhouette: (typeof silhouettes)[number];
  fabric: (typeof fabrics)[number];
};

export function readSelection(params: { get: (key: string) => string | null }): AtelierSelection | undefined {
  const silhouette = silhouettes.find(item => item.id === params.get('silhouette'));
  const fabric = fabrics.find(item => item.id === params.get('fabric'));
  return silhouette && fabric ? { silhouette, fabric } : undefined;
}

export function outfitWhatsApp(message: string) {
  const url = new URL('https://wa.me/2347080829134');
  url.searchParams.set('text', message);
  return url.href;
}
