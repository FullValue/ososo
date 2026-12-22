/** Statut d'ouverture à l'heure de Paris, quel que soit le fuseau du visiteur. */
export function statut(date: Date, ouverture: number, fermeture: number) {
  const h = Number(new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Europe/Paris' }).formatToParts(date).find((p) => p.type === 'hour')!.value);
  return { ouvert: h >= ouverture && h < fermeture };
}
