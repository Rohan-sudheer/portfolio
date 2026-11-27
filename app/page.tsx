import { connection } from "next/server";
import Hero, { Arrow } from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import Contact from "@/components/Contact";
import { getProjects } from "@/lib/store";
import { CATEGORIES } from "@/lib/types";
import { certifications, education, experience, tools } from "./site";

export default async function Home() {
  await connection(); // always read the latest projects saved from /admin
  const projects = await getProjects();
  const groups = CATEGORIES.map((c) => ({ ...c, items: projects.filter((p) => p.category === c.id) })).filter(
    (g) => g.items.length > 0,
  );

  return (
    <main id="top" className="shell">
      <Hero />

      <section className="tools" aria-label="Tools">
        <p className="tools-label">Tools I build with</p>
        <ul className="tools-list">
          {tools.map((t) => (
            <li key={t}>
              <span className="tool-mark" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="section about">
        <div>
          <p className="eyebrow">Behind the work</p>
          <h2>Building machines that understand the world around them</h2>
        </div>
        <div className="about-side">
          <p className="about-lead">
            I&apos;m a Computer Science Engineering student specialising in AI &amp; Robotics at VIT
            Chennai. I build AI systems designed to ship, not just demo: RAG pipelines, multi-agent
            LLM systems and computer vision, backed by robotics, sensor fusion and a published patent.
          </p>
          <div className="about-row">
            <p className="muted small">
              {projects.length} projects · 1 patent
              <br />
              CGPA 8.48 · {certifications.length} certifications
            </p>
            <a href="#contact" className="pill pill-accent">
              Get in touch <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects">
        <div className="projects-head">
          <p className="eyebrow">Selected work</p>
          <h2>Projects</h2>
          <nav className="cat-nav" aria-label="Project categories">
            {groups.map((c, i) => (
              <a key={c.id} href={`#${c.id}`}>
                <span className="hash">#</span>
                {String(i + 1).padStart(2, "0")} {c.label}
              </a>
            ))}
          </nav>
        </div>

        {groups.map((c, i) => (
          <div key={c.id} id={c.id} className="category">
            <div className="category-head">
              <div>
                <p className="category-index">
                  <span className="hash">#</span>
                  {String(i + 1).padStart(2, "0")} · {c.label}
                </p>
                <h3>{c.heading}</h3>
              </div>
              <p className="muted category-blurb">{c.blurb}</p>
            </div>
            <ul className="cards">
              {c.items.map((p, j) => (
                <ProjectCard key={p.slug} project={p} index={j} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="experience" className="section">
        <div className="split-head">
          <div>
            <p className="eyebrow">Experience</p>
            <h2>Where I&apos;ve built</h2>
          </div>
        </div>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.org}>
              <span className="timeline-period">{e.period}</span>
              <div>
                <h4>{e.org}</h4>
                <p className="timeline-role">{e.role}</p>
                <p className="muted">{e.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="two-col">
          <div>
            <p className="eyebrow">Education</p>
            <ol className="timeline compact">
              {education.map((e) => (
                <li key={e.institution}>
                  <span className="timeline-period">{e.period}</span>
                  <div>
                    <h4>{e.institution}</h4>
                    <p className="timeline-role">{e.degree}</p>
                    <p className="muted">{e.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="eyebrow">Certifications</p>
            <ul className="certs">
              {certifications.map((c, i) => (
                <li key={c.title}>
                  <span className="hash">#{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{c.title}</strong>
                    <span className="muted small">{c.issuer}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
