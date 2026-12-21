import Link from "next/link";
import type { ReactNode } from "react";
import { requireDemoWorkspace } from "../../server/workspace-data";
import { AccountMenu, WorkspaceNavigation } from "../../workspace/navigation";

export default async function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  const workspace = await requireDemoWorkspace();
  return (
    <div className="app-frame">
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <header className="site-header">
        <div className="workspace-identity">
          <Link className="wordmark" href="/research">
            Prospect
          </Link>
          <span className="workspace-name">{workspace.name}</span>
        </div>
        <div className="account-bar">
          <span className="profile-label">Sentetik demo</span>
          <AccountMenu />
        </div>
      </header>
      <div className="workspace-frame">
        <aside className="sidebar">
          <WorkspaceNavigation />
        </aside>
        <main className="main-region" id="main" tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}
