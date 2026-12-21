export const regions = {
  "tr-23": "Elazığ",
  "tr-44": "Malatya",
} as const;

export type Region = keyof typeof regions;

export function isRegion(value: unknown): value is Region {
  return typeof value === "string" && Object.hasOwn(regions, value);
}

export function regionName(value: string) {
  return isRegion(value) ? regions[value] : value;
}

export const runLabels: Record<string, string> = {
  queued: "Sırada",
  discovering: "Adaylar aranıyor",
  analyzing: "İnceleniyor",
  completed: "Tamamlandı",
  partial: "Kısmi sonuç",
  failed: "Tamamlanamadı",
  canceled: "İptal edildi",
};
