// Exact matches for the original Supabase seed. Preserve custom content.
const originals = new Map<string, string>([
  ["La technologie, bien choisie.", "Tecnologia scelta con cura."],
  ["La sélection du moment, à prix léger.", "Le offerte del momento a piccoli prezzi."],
  ["Bienvenue chez Nova", "Benvenuti su Nova"],
  ["Consoles", "Console"],
  ["Accessoires & Jeux", "Accessori e giochi"],
  ["Titane naturel · Puce A18 Pro", "Titanio naturale · Chip A18 Pro"],
  ["La puissance Pro dans un design en titane. Un système caméra avancé, un écran immersif et une autonomie pensée pour suivre votre journée.", "Potenza Pro in un design in titanio. Fotocamera evoluta, display immersivo e autonomia pensata per tutta la giornata."],
  ["Offre Nova", "Offerta Nova"],
  ["Stockage", "Capacità"],
  ["128 Go", "128 GB"],
  ["256 Go", "256 GB"],
  ["512 Go", "512 GB"],
  ["Bleu outremer · 128 Go", "Blu oltremare · 128 GB"],
  ["Une expérience iPhone fluide dans un format léger, avec une puce performante, un superbe écran et une nouvelle façon de capturer vos moments.", "Un’esperienza iPhone fluida in un formato leggero, con un chip potente, uno splendido display e un nuovo modo di catturare i tuoi momenti."],
  ["L’expérience nouvelle génération", "L’esperienza di nuova generazione"],
  ["Des chargements ultra-rapides, des mondes immersifs et une manette DualSense pour ressentir chaque action. Choisissez votre édition.", "Caricamenti rapidissimi, mondi immersivi e un controller DualSense per vivere ogni azione. Scegli la tua edizione."],
  ["Édition", "Edizione"],
  ["Avec lecteur", "Con lettore"],
  ["Manette DualSense", "Controller DualSense"],
  ["Ressentez l’action grâce au retour haptique, aux gâchettes adaptatives et à une prise en main confortable.", "Vivi l’azione grazie al feedback aptico, ai grilletti adattivi e all’impugnatura ergonomica."],
  ["Coloris", "Colore"],
  ["Blanc", "Bianco"],
  ["Audio immersif · USB-C", "Audio immersivo · USB-C"],
  ["Une réduction active du bruit remarquable, un mode Transparence adaptatif et un son détaillé pour vous accompagner partout.", "Cancellazione attiva del rumore, modalità Trasparenza adattiva e suono dettagliato ovunque tu vada."],
  ["Prix doux", "Prezzo speciale"],
  ["Boîtier", "Custodia"],
  ["Adaptateur USB-C 20 W", "Alimentatore USB-C da 20 W"],
  ["Compact · Charge rapide", "Compatto · Ricarica rapida"],
  ["Un adaptateur secteur compact pour recharger rapidement les appareils compatibles, à la maison comme en déplacement.", "Un alimentatore compatto per ricaricare rapidamente i dispositivi compatibili a casa e in viaggio."],
  ["Des chargements ultra-rapides, des mondes immersifs et une manette DualSense pour ressentir chaque action.", "Caricamenti rapidissimi, mondi immersivi e un controller DualSense per vivere ogni azione."],
  ["Une réduction active du bruit, un mode Transparence adaptatif et un son détaillé pour vous accompagner partout.", "Cancellazione attiva del rumore, modalità Trasparenza adattiva e suono dettagliato ovunque tu vada."],
  ["Un adaptateur secteur compact pour recharger rapidement les appareils compatibles.", "Un alimentatore compatto per ricaricare rapidamente i dispositivi compatibili."],
]);

export function italianText(value: string) {
  return originals.get(value) ?? value;
}
