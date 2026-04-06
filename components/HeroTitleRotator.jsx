"use client";

import { useEffect, useState } from "react";

const roles = ["Web Developer", "DevOps Engineer", "Cybersecurity Enthusiast", "Founder of DevMind Solution"];

function TypedRole({ text }) {
  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    const typer = setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= text.length) {
          clearInterval(typer);
          return prev;
        }
        return prev + 1;
      });
    }, 40);

    return () => {
      clearInterval(typer);
    };
  }, [text]);

  return <>{text.slice(0, visibleChars)}</>;
}

export default function HeroTitleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const next = setTimeout(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2600);

    return () => {
      clearTimeout(next);
    };
  }, [index]);

  return (
    <span className="inline-flex items-center gap-2" style={{ color: 'var(--primary)' }}>
      <TypedRole key={roles[index]} text={roles[index]} />
      <span className="animate-pulse-subtle">|</span>
    </span>
  );
}
