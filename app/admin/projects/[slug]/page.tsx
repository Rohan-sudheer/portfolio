import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getProject, getProjects } from "@/lib/store";
import ProjectForm from "./ProjectForm";

export const metadata: Metadata = { title: "Edit project", robots: { index: false } };

export default async function EditProject({ params }: { params: Promise<{ slug: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const { slug } = await params;
  const isNew = slug === "new";
  const project = isNew ? undefined : await getProject(slug);
  if (!isNew && !project) notFound();
  const nextOrder = (await getProjects()).length + 1;

  return (
    <main className="admin-shell">
      <Link href="/admin" className="admin-back">← All projects</Link>
      <h1 className="admin-title">{isNew ? "New project" : `Edit: ${project!.title}`}</h1>
      <ProjectForm project={project} nextOrder={nextOrder} />
    </main>
  );
}
