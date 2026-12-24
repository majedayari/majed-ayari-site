/**
 * Événements envoyés à Google Tag Manager (window.dataLayer).
 * Aucune donnée personnelle : ni nom, ni e-mail, ni téléphone, ni texte du message.
 */
type DataLayerEvent = { event: string } & Record<string, string | number | boolean | undefined>;

export function track(e: DataLayerEvent) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(e);
}
