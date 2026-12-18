import type { Product } from "@/lib/types";

export const demoProducts: Product[] = [
  {
    id: "demo-iphone-16-pro", slug: "iphone-16-pro", name: "iPhone 16 Pro", subtitle: "Titanio naturale · Chip A18 Pro",
    description: "Potenza Pro in un design in titanio. Fotocamera evoluta, display immersivo e autonomia pensata per tutta la giornata.",
    price: 1229, compareAtPrice: 1329, imageUrl: "/images/iphone-16-pro.png", categorySlug: "smartphones", categoryName: "iPhone", featured: true, stock: 12, badge: "Offerta Nova",
    variants: [{ id: "demo-iphone-128", name: "Capacità", value: "128 GB", priceDelta: 0, stock: 4, sku: "NOVA-IP16P-128" }, { id: "demo-iphone-256", name: "Capacità", value: "256 GB", priceDelta: 150, stock: 5, sku: "NOVA-IP16P-256" }, { id: "demo-iphone-512", name: "Capacità", value: "512 GB", priceDelta: 400, stock: 3, sku: "NOVA-IP16P-512" }],
  },
  {
    id: "demo-iphone-16", slug: "iphone-16", name: "iPhone 16", subtitle: "Blu oltremare · 128 GB",
    description: "Un’esperienza iPhone fluida in un formato leggero, con un chip potente, uno splendido display e un nuovo modo di catturare i tuoi momenti.",
    price: 969, compareAtPrice: 999, imageUrl: "/images/iphone-16.jpg", categorySlug: "smartphones", categoryName: "iPhone", featured: true, stock: 18, badge: null,
    variants: [{ id: "demo-iphone16-128", name: "Capacità", value: "128 GB", priceDelta: 0, stock: 10 }, { id: "demo-iphone16-256", name: "Capacità", value: "256 GB", priceDelta: 130, stock: 8 }],
  },
  {
    id: "demo-ps5", slug: "playstation-5-slim", name: "PlayStation 5 Slim", subtitle: "L’esperienza di nuova generazione",
    description: "Caricamenti rapidissimi, mondi immersivi e un controller DualSense per vivere ogni azione. Scegli la tua edizione.",
    price: 449, compareAtPrice: 499, imageUrl: "/images/ps5-console.png", categorySlug: "consoles", categoryName: "Console", featured: true, stock: 8, badge: "Best-seller",
    variants: [{ id: "demo-ps5-digital", name: "Edizione", value: "Digital", priceDelta: 0, stock: 3 }, { id: "demo-ps5-disc", name: "Edizione", value: "Con lettore", priceDelta: 100, stock: 5 }],
  },
  {
    id: "demo-dualsense", slug: "manette-dualsense", name: "Controller DualSense", subtitle: "Midnight Black · PS5",
    description: "Vivi l’azione grazie al feedback aptico, ai grilletti adattivi e all’impugnatura ergonomica.",
    price: 74.99, compareAtPrice: 79.99, imageUrl: "/images/dualsense-black.jpg", categorySlug: "accessoires", categoryName: "Accessori e giochi", featured: true, stock: 21, badge: null,
    variants: [{ id: "demo-pad-black", name: "Colore", value: "Midnight Black", priceDelta: 0, stock: 12 }, { id: "demo-pad-white", name: "Colore", value: "Bianco", priceDelta: 0, stock: 9 }],
  },
  {
    id: "demo-airpods", slug: "airpods-pro-2", name: "AirPods Pro 2", subtitle: "Audio immersivo · USB-C",
    description: "Cancellazione attiva del rumore, modalità Trasparenza adattiva e suono dettagliato ovunque tu vada.",
    price: 279, compareAtPrice: 299, imageUrl: "/images/airpods-pro.jpg", categorySlug: "audio", categoryName: "Audio", featured: true, stock: 15, badge: "Prezzo speciale",
    variants: [{ id: "demo-airpods-usbc", name: "Custodia", value: "USB-C", priceDelta: 0, stock: 15 }],
  },
  {
    id: "demo-charger", slug: "adaptateur-usb-c-20w", name: "Alimentatore USB-C da 20 W", subtitle: "Compatto · Ricarica rapida",
    description: "Un alimentatore compatto per ricaricare rapidamente i dispositivi compatibili a casa e in viaggio.",
    price: 25.99, compareAtPrice: null, imageUrl: "/images/iphone-charger.jpg", categorySlug: "accessoires", categoryName: "Accessori e giochi", featured: false, stock: 34, badge: null,
    variants: [{ id: "demo-charger-white", name: "Colore", value: "Bianco", priceDelta: 0, stock: 34 }],
  },
];
