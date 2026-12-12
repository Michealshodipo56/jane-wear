export const silhouettes = [
  { id: 'a-line', name: 'A-line dress', note: 'A shaped waist and a skirt that opens towards the hem.' },
  { id: 'two-piece', name: 'Skirt & blouse', note: 'Separate pieces that let you vary the fit above and below the waist.' },
  { id: 'boubou', name: 'Boubou', note: 'A loose, flowing cut with room across the shoulders and sleeves.' },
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

export function selectionQuery({ silhouette, fabric }: AtelierSelection) {
  return new URLSearchParams({ silhouette: silhouette.id, fabric: fabric.id }).toString();
}

export function outfitWhatsApp(message: string) {
  const url = new URL('https://wa.me/2347080829134');
  url.searchParams.set('text', message);
  return url.href;
}
