export const businessTypes = [
  { value: "barber", label: "Bərbərxana" },
  { value: "beauty", label: "Gözəllik salonu" },
  { value: "nail", label: "Dırnaq studiyası" },
  { value: "other", label: "Digər" },
] as const;

export const staffSizes = ["1", "2–5", "6–15", "16+"] as const;

export const districts = [
  "Binəqədi",
  "Xətai",
  "Xəzər",
  "Qaradağ",
  "Nərimanov",
  "Nəsimi",
  "Nizami",
  "Pirallahı",
  "Sabunçu",
  "Səbail",
  "Suraxanı",
  "Yasamal",
  "Abşeron",
  "Sumqayıt",
  "Gəncə",
  "Digər",
] as const;

export type Registration = {
  businessType: string;
  businessName: string;
  staffSize: string;
  district: string;
  address: string;
  lat: number | null;
  lng: number | null;
  fullName: string;
  phone: string;
  email: string;
  consent: boolean;
};

export type RegistrationErrors = Partial<Record<keyof Registration, string>>;

export const PHONE_RE = /^\+994\s?(10|12|50|51|55|60|70|77|99)\s?\d{3}\s?\d{2}\s?\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const stepFields: (keyof Registration)[][] = [
  ["businessType", "businessName", "staffSize"],
  ["district", "address", "lat"],
  ["fullName", "phone", "email", "consent"],
];

export function validate(data: Partial<Registration>, fields?: (keyof Registration)[]): RegistrationErrors {
  const e: RegistrationErrors = {};
  const check = (k: keyof Registration) => !fields || fields.includes(k);
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  if (check("businessType") && !businessTypes.some((t) => t.value === data.businessType)) e.businessType = "Biznes növünü seçin";
  if (check("businessName") && str(data.businessName).length < 2) e.businessName = "Biznesin adını daxil edin";
  if (check("staffSize") && !staffSizes.includes(data.staffSize as (typeof staffSizes)[number])) e.staffSize = "Usta sayını seçin";
  if (check("district") && !districts.includes(data.district as (typeof districts)[number])) e.district = "Rayonu seçin";
  if (check("address") && str(data.address).length < 5) e.address = "Dəqiq ünvanı daxil edin";
  if (check("lat") && (typeof data.lat !== "number" || typeof data.lng !== "number")) e.lat = "Salonun yerini xəritədə işarələyin";
  if (check("fullName") && str(data.fullName).length < 3) e.fullName = "Ad və soyadınızı daxil edin";
  if (check("phone") && !PHONE_RE.test(str(data.phone))) e.phone = "Nömrəni +994 50 123 45 67 formatında daxil edin";
  if (check("email") && !EMAIL_RE.test(str(data.email))) e.email = "Düzgün e-poçt ünvanı daxil edin";
  if (check("consent") && data.consent !== true) e.consent = "Davam etmək üçün razılıq verin";
  return e;
}
