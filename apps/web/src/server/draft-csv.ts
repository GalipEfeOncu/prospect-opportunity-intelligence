type CsvDraft = {
  candidateName: string;
  subject: string;
  body: string;
  offer: { version: number };
  dataOrigin: string;
};

function csvCell(value: string) {
  const safe = /^\s*[\t\r\n=+\-@＝＋－＠]/u.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

export function draftCsv(drafts: readonly CsvDraft[]) {
  return (
    [
      ["Firma", "Konu", "Gövde", "Teklif sürümü", "Veri kökeni"],
      ...drafts.map((draft) => [
        draft.candidateName,
        draft.subject,
        draft.body,
        String(draft.offer.version),
        draft.dataOrigin,
      ]),
    ]
      .map((fields) => fields.map(csvCell).join(","))
      .join("\r\n") + "\r\n"
  );
}
