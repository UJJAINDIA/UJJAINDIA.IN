import Link from "@/components/AppLink";
import { FileText, FolderKanban, Image as ImageIcon, LayoutDashboard, LogOut, Tags, ExternalLink } from "lucide-react";
import { requireAdmin } from "@/lib/admin/session";
import { logout } from "../actions";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const s = await requireAdmin();
  const items = [
    { href: "/admin", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { href: "/admin/posts", label: "Blog posts", icon: <FileText size={18} /> },
    { href: "/admin/projects", label: "Portfolio", icon: <FolderKanban size={18} /> },
    { href: "/admin/categories", label: "Categories", icon: <Tags size={18} /> },
    { href: "/admin/media", label: "Images", icon: <ImageIcon size={18} /> },
  ];
  return (
    <div className="adm">
      <aside className="adm__side">
        <Link href="/admin" className="adm__brand"><img src="/brand/logo-light.png" alt="UJJAINDIA Technology" width={150} height={33} /></Link>
        <AdminNav items={items} />
        <div className="adm__me">
          <small>Signed in as</small>
          <span>{s.email}</span>
          <a href="/" target="_blank" rel="noopener noreferrer" className="adm__view"><ExternalLink size={16} /> View website</a>
          <form action={logout}><button type="submit" className="adm__logout"><LogOut size={16} /> Sign out</button></form>
        </div>
      </aside>
      <div className="adm__main">{children}</div>
    </div>
  );
}
