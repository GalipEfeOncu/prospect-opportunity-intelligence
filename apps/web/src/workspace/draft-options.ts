export type DraftSubjectStyle = "note" | "meeting";
export type DraftClosingStyle = "meeting" | "details";

export function draftSubjects(
  offer: string,
): Record<DraftSubjectStyle, string> {
  return {
    note: `${offer} hakkında kısa bir not`,
    meeting: `${offer} için görüşme önerisi`,
  };
}

export const draftClosings: Record<DraftClosingStyle, string> = {
  meeting: "Uygun görürseniz kısa bir görüşme için zaman ayırabilirim.",
  details: "Dilerseniz ayrıntıları kısa bir görüşmede paylaşabilirim.",
};
