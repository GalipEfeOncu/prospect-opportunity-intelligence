"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";
import { cancelResearch } from "../app/actions";

function CancelButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="secondary" disabled={pending}>
      {pending ? "İptal ediliyor…" : "Araştırmayı iptal et"}
    </button>
  );
}

export function ResearchProgress({ runId }: { runId: string }) {
  const router = useRouter();
  useEffect(() => {
    const timer = window.setInterval(() => router.refresh(), 1250);
    return () => window.clearInterval(timer);
  }, [router]);
  return (
    <form action={cancelResearch}>
      <input name="runId" type="hidden" value={runId} />
      <CancelButton />
    </form>
  );
}
