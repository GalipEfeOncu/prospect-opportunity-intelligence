import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import "./styles.css";

export const metadata: Metadata = {
  title: { default: "Prospect · Yerel demo", template: "%s · Prospect" },
  robots: { index: false, follow: false },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const preference = (await cookies()).get("prospect-theme")?.value;
  const theme =
    preference === "dark" || preference === "light" ? preference : "system";
  return (
    <html lang="tr" data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
