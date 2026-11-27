import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Arrow } from "@/components/Hero";
import Cover from "@/components/Cover";
import { getProject, getProjects } from "@/lib/store";
import { CATEGORIES } from "@/lib/types";
import Contact from "@/components/Contact";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug);
  return p ? { title: `${p.title}: Rohan Sudheer`, description: p.summary } : { title: "Project not found" };
}

export default async function ProjectPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const all = await getProjects();
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();
  const p = all[idx];
  const cat = CATEGORIES.find((c) => c.id === p.category)!;
  const next = all[(idx + 1) % all.length];
  const paragraphs = p.description.split(/\n\s*\n/).filter(Boolean);

  return (
    <main id="top" className="shell">
      <header className="detail-hero">
        <nav className="nav">
          <Link href="/" className="logo">Rohan Sudheer</Link>
          <div className="nav-links">
            <Link href="/#about">About</Link>
            <Link href="/#projects">Projects</Link>
            <Link href="/#experience">Experience</Link>
            <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
          </div>
          <Link href="/#contact" className="pill pill-light">
            Get in touch <Arrow />
          </Link>
        </nav>

        <div className="detail-head">
          <Link href={`/#${cat.id}`} className="detail-crumb">
            ← {cat.label} projects
          </Link>
          <h1>{p.title}</h1>
          <p className="detail-summary">{p.summary}</p>
          <dl className="detail-meta">
            <div><dt>Category</dt><dd>{cat.label}</dd></div>
            {p.year && <div><dt>Year</dt><dd>{p.year}</dd></div>}
            {p.role && <div><dt>Role</dt><dd>{p.role}</dd></div>}
            <div><dt>Stack</dt><dd>{p.tech.slice(0, 3).join(", ")}{p.tech.length > 3 ? "…" : ""}</dd></div>
          </dl>
        </div>
      </header>

      <Cover project={p} className="detail-cover" />

      <section className="detail-body">
        <article className="detail-main">
          <p className="eyebrow">Overview</p>
          {paragraphs.length ? paragraphs.map((t, i) => <p key={i} className="detail-p">{t}</p>) : (
            <p className="detail-p">{p.summary}</p>
          )}

          {p.highlights.length > 0 && (
            <>
              <p className="eyebrow detail-gap">Key highlights</p>
              <ol className="highlights">
                {p.highlights.map((h, i) => (
                  <li key={i}>
                    <span className="hash">#{String(i + 1).padStart(2, "0")}</span>
                    {h}
                  </li>
                ))}
              </ol>
            </>
          )}
        </article>

        <aside className="detail-side">
          <div className="side-card">
            <p className="side-label">Tech stack</p>
            <ul className="tags">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          {(p.github || p.demo) && (
            <div className="side-card side-links">
              <p className="side-label">Links</p>
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="pill pill-accent">
                  Live demo <Arrow />
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" className="pill pill-outline">
                  Source code <Arrow />
                </a>
              )}
            </div>
          )}
        </aside>
      </section>

      {next && next.slug !== p.slug && (
        <Link href={`/projects/${next.slug}`} className="next-project">
          <span className="muted small">Next project</span>
          <span className="next-title">{next.title} →</span>
        </Link>
      )}

      <Contact />
    </main>
  );
}
