import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getProjects } from "@/lib/store";
import { CATEGORIES } from "@/lib/types";
import { logout, removeProject } from "./actions";
import ConfirmButton from "./ConfirmButton";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const [projects, { saved }] = await Promise.all([getProjects(), searchParams]);

  return (
    <main className="admin-shell">
      <header className="admin-top">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="admin-title">Projects</h1>
        </div>
        <div className="admin-actions">
          <Link href="/" className="btn btn-ghost" target="_blank">View site ↗</Link>
          <Link href="/admin/projects/new" className="btn btn-accent">+ New project</Link>
          <form action={logout}>
            <button className="btn btn-ghost">Log out</button>
          </form>
        </div>
      </header>

      {saved && <p className="form-ok" role="status">Saved “{saved}”. It is live on the site now.</p>}

      {CATEGORIES.map((c) => {
        const items = projects.filter((p) => p.category === c.id);
        return (
          <section key={c.id} className="admin-group">
            <h2 className="admin-group-title">
              {c.label} <span className="muted">({items.length})</span>
            </h2>
            {items.length === 0 && <p className="muted small">No projects yet.</p>}
            <ul className="admin-list">
              {items.map((p) => (
                <li key={p.slug} className="admin-row">
                  <div className="admin-thumb">
                    {p.image ? <img src={`/media/${p.image}`} alt="" /> : <span>No image</span>}
                  </div>
                  <div className="admin-row-main">
                    <strong>{p.title}</strong>
                    <span className="muted small">/{p.slug} · order {p.order}</span>
                  </div>
                  <div className="admin-row-actions">
                    <Link href={`/projects/${p.slug}`} className="btn btn-ghost btn-sm" target="_blank">View</Link>
                    <Link href={`/admin/projects/${p.slug}`} className="btn btn-ghost btn-sm">Edit</Link>
                    <form action={removeProject}>
                      <input type="hidden" name="slug" value={p.slug} />
                      <ConfirmButton message={`Delete “${p.title}”? This cannot be undone.`}>Delete</ConfirmButton>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
