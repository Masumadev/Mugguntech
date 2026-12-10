"use client";

import { useEffect, useState } from "react";
import styles from "./service-detail.module.css";

export default function SectionNavigation({ sections }) {
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const headings = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      const readingLine = Math.min(160, window.innerHeight * 0.3);
      const current = headings.findLast(
        (heading) => heading.getBoundingClientRect().top <= readingLine,
      );
      setActiveId(current?.id ?? sections[0].id);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [sections]);

  return (
    <aside className={styles.sidebar}>
      <nav aria-label="On this page">
        <p>On this page</p>
        <ul>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={activeId === id ? "location" : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
