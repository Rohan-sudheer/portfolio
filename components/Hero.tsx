"use client";

import { useRef } from "react";
import DroneSim from "./DroneSim";
import { focusAreas } from "@/app/site";

export function Arrow() {
  return (
    <span className="pill-arrow" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Hero() {
  const hudRef = useRef<HTMLSpanElement>(null);

  return (
    <header className="hero">
      <DroneSim hudRef={hudRef} />

      <nav className="nav">
        <a href="#top" className="logo">Rohan Sudheer</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        </div>
        <a href="#contact" className="pill pill-light">
          Get in touch <Arrow />
        </a>
      </nav>

      <div className="hero-body">
        <div className="hero-title">
          <p className="hero-hey">Hey, I&apos;m Rohan</p>
          <h1>
            Robotics &amp;
            <br />
            AI Engineer
          </h1>
        </div>
        <div className="hero-side">
          <p className="hud">
            <span className="hud-dot" />
            <span ref={hudRef}>Patrol · 51 kn · bank 0°</span>
          </p>
          <p className="hero-tagline">Machines that see, decide and move.</p>
          <p className="hero-sub">
            I build autonomous systems, from perception and control to the software around them.
            Move your cursor here and the drone will fly to it and circle overhead.
          </p>
        </div>
      </div>

      <ol className="focus">
        {focusAreas.map((f, i) => (
          <li key={f}>
            <span className="focus-num">
              <span className="hash">#</span>
              {String(i + 1).padStart(2, "0")}
            </span>
            {f}
          </li>
        ))}
      </ol>
    </header>
  );
}
