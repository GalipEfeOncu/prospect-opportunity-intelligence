import assert from "node:assert/strict";
import { test } from "node:test";
import { draftCsv } from "../src/server/draft-csv.ts";

const draft = {
  candidateName: 'Örnek, "Firma"',
  subject: "Randevu",
  body: "Birinci satır\nİkinci satır",
  offer: { version: 2 },
  dataOrigin: "synthetic",
};

test("CSV exposes only document fields and quotes commas, quotes and line breaks", () => {
  const row = { ...draft, recipient: "excluded", tenant_id: "excluded" };
  assert.equal(
    draftCsv([row]),
    '"Firma","Konu","Gövde","Teklif sürümü","Veri kökeni"\r\n"Örnek, ""Firma""","Randevu","Birinci satır\nİkinci satır","2","synthetic"\r\n',
  );
});

test("CSV emits suspect leading characters as text", () => {
  for (const subject of [
    "=örnek",
    "+örnek",
    "-örnek",
    "@örnek",
    "\törnek",
    "\rörnek",
    "\nörnek",
    "  ＝örnek",
  ]) {
    assert.ok(draftCsv([{ ...draft, subject }]).includes(`"'${subject}"`));
  }
});
