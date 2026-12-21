"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { signOut } from "../app/actions";

const sections = [
  { href: "/research", title: "Araştırmalar" },
  { href: "/offers", title: "Teklifler" },
];

export function WorkspaceNavigation() {
  const current = usePathname();
  return (
    <nav className="workspace-nav" aria-label="İş menüsü">
      {sections.map(({ href, title }) => (
        <Link
          href={href}
          key={href}
          aria-current={
            current === href || current.startsWith(href + "/")
              ? "page"
              : undefined
          }
        >
          {title}
        </Link>
      ))}
    </nav>
  );
}

export function AccountMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <details
      className="account-menu"
      ref={menu}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          close();
          summary.current?.focus();
        }
      }}
    >
      <summary ref={summary}>Hesap</summary>
      <div className="account-panel">
        <Link href="/settings" onClick={close}>
          Ayarlar
        </Link>
        <form action={signOut}>
          <button className="quiet" type="submit">
            Oturumu kapat
          </button>
        </form>
      </div>
    </details>
  );
}
