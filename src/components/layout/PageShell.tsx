import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";

export function PageShell({ name, children }: { name: string; children: ReactNode }) {
  return <div className="site-shell"><Sidebar name={name} /><main className="main-content">{children}</main></div>;
}
