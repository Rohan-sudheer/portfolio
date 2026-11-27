import { Arrow } from "./Hero";
import { SOCIAL } from "@/app/site";

export default function Contact() {
  return (
    <>
      <section id="contact" className="contact">
        <p className="eyebrow eyebrow-dark">Let&apos;s build something</p>
        <h2>Have a robot, model or product in mind?</h2>
        <div className="contact-actions">
          <a href={`mailto:${SOCIAL.email}`} className="pill pill-dark">
            {SOCIAL.email} <Arrow />
          </a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" className="contact-link">LinkedIn ↗</a>
          <a href={SOCIAL.github} target="_blank" rel="noreferrer" className="contact-link">GitHub ↗</a>
          <a href={SOCIAL.resume} target="_blank" rel="noreferrer" className="contact-link">Resume ↗</a>
        </div>
      </section>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Rohan Sudheer</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
