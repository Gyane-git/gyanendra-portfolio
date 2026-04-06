"use client";

import { useEffect, useRef, useState } from "react";

export default function SkillCategory({ group }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const top = group.items.reduce((a, b) => (a.level > b.level ? a : b), group.items[0]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400&display=swap');

        .sc-card {
          font-family: 'DM Sans', sans-serif;
          background: #0a0a0f;
          border-radius: 20px;
          padding: clamp(1.6rem, 3vw, 2.25rem);
          position: relative; overflow: hidden;
          isolation: isolate;
          transition: box-shadow .3s;
        }
        .sc-card:hover { box-shadow: 0 0 0 1px rgba(200,255,62,.2), 0 24px 48px rgba(10,10,15,.18); }

        /* texture */
        .sc-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(200,255,62,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,255,62,.03) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }
        .sc-glow {
          position: absolute; width: 300px; height: 250px;
          top: -80px; right: -80px;
          background: radial-gradient(ellipse, rgba(200,255,62,.09) 0%, transparent 65%);
          pointer-events: none;
        }

        /* header */
        .sc-header {
          display: flex; align-items: flex-start;
          justify-content: space-between; gap: 1rem;
          margin-bottom: 1.6rem;
          position: relative;
        }
        .sc-cat-tag {
          font-family: 'Syne', sans-serif;
          font-size: .58rem; font-weight: 700;
          letter-spacing: .18em; text-transform: uppercase;
          color: rgba(200,255,62,.6);
          background: rgba(200,255,62,.07);
          border: 1px solid rgba(200,255,62,.12);
          padding: .22rem .7rem;
          border-radius: 999px;
          display: inline-block; margin-bottom: .6rem;
        }
        .sc-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.1rem; font-weight: 800;
          letter-spacing: -.02em; line-height: 1.1;
          color: #fff;
        }
        .sc-top-badge {
          font-family: 'Syne', sans-serif;
          font-size: .6rem; font-weight: 700;
          letter-spacing: .1em; text-transform: uppercase;
          color: #0a0a0f;
          background: #c8ff3e;
          padding: .28rem .7rem;
          border-radius: 999px;
          white-space: nowrap; flex-shrink: 0;
          margin-top: .2rem;
        }

        /* divider */
        .sc-rule {
          height: 1px;
          background: linear-gradient(90deg, rgba(200,255,62,.2), transparent);
          margin-bottom: 1.4rem;
        }

        /* skill rows */
        .sc-list { display: flex; flex-direction: column; gap: 1.1rem; position: relative; }

        .sc-item {}
        .sc-item-row {
          display: flex; justify-content: space-between;
          align-items: baseline; gap: .5rem;
          margin-bottom: .45rem;
        }
        .sc-skill-name {
          font-size: .85rem; font-weight: 400;
          color: rgba(245,243,238,.65);
          letter-spacing: .01em;
        }
        .sc-skill-pct {
          font-family: 'Syne', sans-serif;
          font-size: .72rem; font-weight: 700;
          color: #c8ff3e;
          letter-spacing: .04em;
        }

        /* track */
        .sc-track {
          height: 5px; border-radius: 999px;
          background: rgba(245,243,238,.07);
          overflow: visible; position: relative;
        }
        .sc-fill {
          height: 100%; border-radius: 999px;
          background: linear-gradient(90deg, rgba(200,255,62,.5) 0%, #c8ff3e 100%);
          width: 0;
          transition: width 1s cubic-bezier(.4,0,.2,1);
          position: relative;
        }
        .sc-fill.sc-animate { /* width set inline after mount */ }

        /* glow tip */
        .sc-fill::after {
          content: '';
          position: absolute; right: -1px; top: 50%;
          transform: translateY(-50%);
          width: 8px; height: 8px; border-radius: 50%;
          background: #c8ff3e;
          box-shadow: 0 0 10px 2px rgba(200,255,62,.55);
        }

        /* level label under bar */
        .sc-level-strip {
          display: flex; justify-content: space-between;
          margin-top: .35rem;
        }
        .sc-level-label {
          font-size: .6rem; font-weight: 300;
          color: rgba(245,243,238,.2);
          letter-spacing: .06em; text-transform: uppercase;
        }

        /* footer count */
        .sc-footer {
          display: flex; align-items: center; justify-content: space-between;
          margin-top: 1.75rem;
          padding-top: 1.1rem;
          border-top: 1px solid rgba(245,243,238,.05);
        }
        .sc-count {
          font-size: .72rem; font-weight: 300;
          color: rgba(245,243,238,.22);
          letter-spacing: .04em;
        }
        .sc-avg {
          font-family: 'Syne', sans-serif;
          font-size: .68rem; font-weight: 700;
          letter-spacing: .1em; text-transform: uppercase;
          color: rgba(245,243,238,.3);
        }
        .sc-avg span { color: #c8ff3e; }
      `}</style>

      <article className="sc-card" ref={ref}>
        <div className="sc-grid" aria-hidden="true" />
        <div className="sc-glow"  aria-hidden="true" />

        <div className="sc-header">
          <div>
            <span className="sc-cat-tag">Skill Group</span>
            <h3 className="sc-title">{group.category}</h3>
          </div>
          <span className="sc-top-badge">★ {top.name}</span>
        </div>

        <div className="sc-rule" />

        <div className="sc-list">
          {group.items.map((skill) => (
            <div className="sc-item" key={skill.name}>
              <div className="sc-item-row">
                <span className="sc-skill-name">{skill.name}</span>
                <span className="sc-skill-pct">{skill.level}%</span>
              </div>
              <div className="sc-track">
                <div
                  className="sc-fill"
                  style={{ width: visible ? `${skill.level}%` : "0%" }}
                />
              </div>
              <div className="sc-level-strip">
                <span className="sc-level-label">Beginner</span>
                <span className="sc-level-label">Expert</span>
              </div>
            </div>
          ))}
        </div>

        <div className="sc-footer">
          <span className="sc-count">{group.items.length} skills tracked</span>
          <span className="sc-avg">
            Avg <span>{Math.round(group.items.reduce((s, i) => s + i.level, 0) / group.items.length)}%</span>
          </span>
        </div>
      </article>
    </>
  );
}