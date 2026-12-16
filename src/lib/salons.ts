export type SalonType = "barber" | "beauty";

export type Salon = {
  id: string;
  name: string;
  type: SalonType;
  district: string;
  address: string;
  rating: number;
  reviews: number;
  priceFrom: number;
  nextSlot: string;
  services: string[];
  coords: [number, number];
};

export const BAKU_CENTER: [number, number] = [40.3893, 49.8574];

export const typeLabels: Record<SalonType, string> = {
  barber: "Bərbərxana",
  beauty: "Gözəllik salonu",
};

const norm = (s: string) => s.toLocaleLowerCase("az");

export function matchesQuery(salon: Salon, query: string) {
  const tokens = norm(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const fields = [salon.name, salon.district, salon.address, ...salon.services].map(norm);
  return tokens.every((t) => fields.some((f) => f.includes(t)));
}

// Nümunə məlumatlar: real API qoşulana qədər xəritəni nümayiş etdirmək üçündür.
export const salons: Salon[] = [
  {
    id: "gentlemans-barber",
    name: "Gentleman's Barber",
    type: "barber",
    district: "Səbail",
    address: "Nizami küç. 64",
    rating: 4.9,
    reviews: 312,
    priceFrom: 20,
    nextSlot: "Bu gün 15:30",
    services: ["Saç kəsimi", "Saqqal", "Üz qırxımı"],
    coords: [40.3775, 49.8455],
  },
  {
    id: "lumiere-beauty",
    name: "Lumière Beauty Studio",
    type: "beauty",
    district: "Nəsimi",
    address: "28 May küç. 12",
    rating: 4.8,
    reviews: 246,
    priceFrom: 25,
    nextSlot: "Bu gün 16:00",
    services: ["Manikür", "Pedikür", "Saç boyama"],
    coords: [40.3796, 49.8505],
  },
  {
    id: "old-school",
    name: "Old School Barbershop",
    type: "barber",
    district: "İçərişəhər",
    address: "Kiçik Qala küç. 9",
    rating: 4.8,
    reviews: 198,
    priceFrom: 18,
    nextSlot: "Bu gün 17:00",
    services: ["Saç kəsimi", "Saqqal dizaynı"],
    coords: [40.3664, 49.8338],
  },
  {
    id: "sabina-gozellik",
    name: "Səbinə Gözəllik Mərkəzi",
    type: "beauty",
    district: "Yasamal",
    address: "Şərifzadə küç. 145",
    rating: 4.7,
    reviews: 173,
    priceFrom: 15,
    nextSlot: "Sabah 11:00",
    services: ["Saç düzümü", "Makiyaj", "Keratin"],
    coords: [40.3918, 49.8128],
  },
  {
    id: "bulvar-barber",
    name: "Bulvar Barber Club",
    type: "barber",
    district: "Səbail",
    address: "Neftçilər pr. 77",
    rating: 4.6,
    reviews: 121,
    priceFrom: 22,
    nextSlot: "Bu gün 18:30",
    services: ["Saç kəsimi", "Uşaq saç kəsimi"],
    coords: [40.3698, 49.8452],
  },
  {
    id: "glow-nail",
    name: "Glow Nail & Spa",
    type: "beauty",
    district: "Nərimanov",
    address: "Təbriz küç. 37",
    rating: 4.9,
    reviews: 287,
    priceFrom: 20,
    nextSlot: "Bu gün 14:00",
    services: ["Manikür", "Pedikür", "Spa"],
    coords: [40.4055, 49.8705],
  },
  {
    id: "ag-seher-barber",
    name: "Ağ Şəhər Barber",
    type: "barber",
    district: "Xətai",
    address: "Ağ Şəhər bulvarı 4",
    rating: 4.7,
    reviews: 96,
    priceFrom: 25,
    nextSlot: "Bu gün 19:00",
    services: ["Saç kəsimi", "Saqqal", "Saç boyama"],
    coords: [40.3792, 49.8795],
  },
  {
    id: "genclik-lounge",
    name: "Gənclik Beauty Lounge",
    type: "beauty",
    district: "Nərimanov",
    address: "Ataturk pr. 21",
    rating: 4.6,
    reviews: 142,
    priceFrom: 18,
    nextSlot: "Sabah 10:30",
    services: ["Qaş və kirpik", "Üz baxımı"],
    coords: [40.4005, 49.8525],
  },
  {
    id: "mr-fade",
    name: "Mr. Fade Barber",
    type: "barber",
    district: "Xətai",
    address: "Həzi Aslanov küç. 88",
    rating: 4.8,
    reviews: 164,
    priceFrom: 15,
    nextSlot: "Bu gün 16:30",
    services: ["Fade", "Saç kəsimi", "Saqqal"],
    coords: [40.3735, 49.9508],
  },
  {
    id: "elegance-salon",
    name: "Elegance Salon",
    type: "beauty",
    district: "Nəsimi",
    address: "Bakıxanov küç. 31",
    rating: 4.7,
    reviews: 209,
    priceFrom: 30,
    nextSlot: "Bu gün 17:30",
    services: ["Saç düzümü", "Gəlin paketi", "Makiyaj"],
    coords: [40.3858, 49.8418],
  },
  {
    id: "classic-cut",
    name: "Classic Cut",
    type: "barber",
    district: "Yasamal",
    address: "20 Yanvar küç. 5",
    rating: 4.5,
    reviews: 88,
    priceFrom: 12,
    nextSlot: "Bu gün 13:30",
    services: ["Saç kəsimi", "Uşaq saç kəsimi"],
    coords: [40.4035, 49.8085],
  },
  {
    id: "bella-rosa",
    name: "Bella Rosa Beauty",
    type: "beauty",
    district: "Yasamal",
    address: "H. Cavid pr. 18",
    rating: 4.8,
    reviews: 231,
    priceFrom: 22,
    nextSlot: "Sabah 12:00",
    services: ["Manikür", "Saç boyama", "Keratin"],
    coords: [40.3755, 49.8155],
  },
  {
    id: "kral-berber",
    name: "Kral Bərbərxanası",
    type: "barber",
    district: "Xətai",
    address: "Əhmədli, Q. Qarayev küç. 12",
    rating: 4.6,
    reviews: 77,
    priceFrom: 10,
    nextSlot: "Bu gün 15:00",
    services: ["Saç kəsimi", "Saqqal"],
    coords: [40.3845, 49.9535],
  },
  {
    id: "avrora-estetik",
    name: "Avrora Estetik",
    type: "beauty",
    district: "Binəqədi",
    address: "Azadlıq pr. 196",
    rating: 4.7,
    reviews: 119,
    priceFrom: 35,
    nextSlot: "Sabah 14:30",
    services: ["Kosmetologiya", "Üz baxımı", "Masaj"],
    coords: [40.4185, 49.8275],
  },
  {
    id: "atelier-brow",
    name: "Atelier Brow & Lash",
    type: "beauty",
    district: "Nəsimi",
    address: "S. Vurğun küç. 43",
    rating: 4.9,
    reviews: 156,
    priceFrom: 20,
    nextSlot: "Bu gün 18:00",
    services: ["Qaş dizaynı", "Kirpik laminasiyası"],
    coords: [40.3885, 49.8475],
  },
  {
    id: "barber-station",
    name: "Barber Station",
    type: "barber",
    district: "Nizami",
    address: "Qara Qarayev pr. 61",
    rating: 4.7,
    reviews: 103,
    priceFrom: 14,
    nextSlot: "Bu gün 20:00",
    services: ["Saç kəsimi", "Saqqal", "Üz qırxımı"],
    coords: [40.4175, 49.9165],
  },
];
