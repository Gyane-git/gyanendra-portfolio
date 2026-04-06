import Container from "@/components/Container";
import { education } from "@/data/experience";
import { devMind } from "@/data/site";

export default function AboutHero() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;1,9..40,300&display=swap');

        .ah-root { font-family: 'DM Sans', sans-serif; padding: clamp(4rem,8vw,7rem) 0; }

        /* ── Header ── */
        .ah-header { margin-bottom: clamp(3rem,6vw,5rem); position: relative; }
        .ah-eyebrow {
          font-family: 'Syne', sans-serif;
          font-size: .65rem; font-weight: 700;
          letter-spacing: .28em; text-transform: uppercase;
          color: #c8ff3e;
          display: inline-flex; align-items: center; gap: 10px;
          margin-bottom: 1.25rem;
        }
        .ah-eyebrow::before {
          content: '';
          width: 28px; height: 1px;
          background: #c8ff3e;
        }
        .ah-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2rem, 5vw, 3.75rem);
          letter-spacing: -.035em; line-height: .97;
          color: #0a0a0f;
          max-width: 720px;
          margin-bottom: 1.25rem;
        }
        .ah-title-accent { color: #c8ff3e; -webkit-text-stroke: 0; }
        .ah-desc {
          font-size: clamp(.9rem,1.5vw,1.05rem);
          font-weight: 300; line-height: 1.75;
          color: #6b6b7a;
          max-width: 560px;
        }

        /* ── Grid ── */
        .ah-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        @media (max-width: 768px) { .ah-grid { grid-template-columns: 1fr; } }

        /* ── Cards ── */
        .ah-card {
          background: #0a0a0f;
          border-radius: 20px;
          padding: clamp(1.75rem,3.5vw,2.75rem);
          position: relative; overflow: hidden;
          isolation: isolate;
        }
        .ah-card-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(200,255,62,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,255,62,.03) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }
        .ah-card-glow {
          position: absolute; width: 400px; height: 300px;
          border-radius: 50%;
          pointer-events: none;
        }
        .ah-card-glow-tl { top: -120px; left: -120px; background: radial-gradient(ellipse, rgba(200,255,62,.1) 0%, transparent 65%); }
        .ah-card-glow-br { bottom: -100px; right: -100px; background: radial-gradient(ellipse, rgba(200,255,62,.06) 0%, transparent 65%); }

        .ah-card-tag {
          font-family: 'Syne', sans-serif;
          font-size: .6rem; font-weight: 700;
          letter-spacing: .2em; text-transform: uppercase;
          color: rgba(200,255,62,.7);
          background: rgba(200,255,62,.08);
          border: 1px solid rgba(200,255,62,.15);
          padding: .3rem .8rem;
          border-radius: 999px;
          display: inline-block;
          margin-bottom: 1.25rem;
        }
        .ah-card-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.25rem, 2.5vw, 1.6rem);
          font-weight: 800;
          letter-spacing: -.025em;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 1.75rem;
          position: relative;
        }
        .ah-card-title::after {
          content: '';
          display: block; margin-top: 1rem;
          width: 36px; height: 2px;
          background: #c8ff3e;
          border-radius: 2px;
        }

        /* ── Education items ── */
        .ah-edu-list { display: flex; flex-direction: column; gap: .85rem; }
        .ah-edu-item {
          background: rgba(245,243,238,.04);
          border: 1px solid rgba(245,243,238,.07);
          border-radius: 14px;
          padding: 1.1rem 1.25rem;
          position: relative;
          transition: border-color .25s, background .25s;
          cursor: default;
        }
        .ah-edu-item:hover {
          border-color: rgba(200,255,62,.25);
          background: rgba(200,255,62,.04);
        }
        .ah-edu-item::before {
          content: '';
          position: absolute; left: 0; top: 16px; bottom: 16px;
          width: 2px; border-radius: 0 2px 2px 0;
          background: rgba(200,255,62,.35);
        }
        .ah-edu-item:hover::before { background: #c8ff3e; }
        .ah-edu-row {
          display: flex; justify-content: space-between;
          align-items: flex-start; gap: 1rem;
          margin-bottom: .5rem;
        }
        .ah-edu-title {
          font-family: 'Syne', sans-serif;
          font-size: .92rem; font-weight: 700;
          color: #fff; line-height: 1.3;
        }
        .ah-edu-period {
          font-size: .68rem; font-weight: 600;
          font-family: 'Syne', sans-serif;
          letter-spacing: .1em;
          color: #c8ff3e;
          background: rgba(200,255,62,.1);
          border: 1px solid rgba(200,255,62,.15);
          padding: .2rem .6rem;
          border-radius: 999px;
          white-space: nowrap; flex-shrink: 0;
        }
        .ah-edu-desc {
          font-size: .825rem; font-weight: 300;
          color: rgba(245,243,238,.42);
          line-height: 1.65;
        }

        /* ── Founder story ── */
        .ah-story-body {
          font-size: .9rem; font-weight: 300;
          color: rgba(245,243,238,.5);
          line-height: 1.82;
          margin-bottom: 1.75rem;
        }
        .ah-vision-block {
          background: rgba(200,255,62,.06);
          border: 1px solid rgba(200,255,62,.14);
          border-radius: 14px;
          padding: 1.25rem 1.4rem;
          position: relative;
        }
        .ah-vision-block::before {
          content: '"';
          position: absolute; top: -1rem; left: 1rem;
          font-family: 'Syne', sans-serif;
          font-size: 4rem; font-weight: 800;
          color: rgba(200,255,62,.2);
          line-height: 1;
        }
        .ah-vision-label {
          font-family: 'Syne', sans-serif;
          font-size: .6rem; font-weight: 700;
          letter-spacing: .22em; text-transform: uppercase;
          color: rgba(200,255,62,.6);
          margin-bottom: .65rem;
        }
        .ah-vision-text {
          font-size: .9rem; font-weight: 300; font-style: italic;
          color: rgba(245,243,238,.65);
          line-height: 1.75;
        }

        /* ── Traits / pillars ── */
        .ah-pillars {
          display: flex; flex-direction: column; gap: .6rem;
          margin-top: 1.75rem;
        }
        .ah-pillar {
          display: flex; align-items: center; gap: 10px;
          font-size: .83rem; font-weight: 300;
          color: rgba(245,243,238,.5);
        }
        .ah-pillar-icon {
          width: 28px; height: 28px; border-radius: 8px;
          background: rgba(200,255,62,.08);
          border: 1px solid rgba(200,255,62,.12);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ah-pillar-icon svg { width: 13px; height: 13px; stroke: #c8ff3e; }
      `}</style>

      <section className="ah-root">
        <Container>

          {/* ── Header ── */}
          <div className="ah-header">
            <p className="ah-eyebrow">About Me</p>
            <h1 className="ah-title">
              Developer Mindset,<br />
              Security Awareness,{" "}
              <span className="ah-title-accent">Founder Vision</span>
            </h1>
            <p className="ah-desc">
              I combine engineering execution with startup thinking to build products that solve practical business problems.
            </p>
          </div>

          {/* ── Two-column grid ── */}
          <div className="ah-grid">

            {/* Education card */}
            <article className="ah-card">
              <div className="ah-card-grid" aria-hidden="true" />
              <div className="ah-card-glow ah-card-glow-tl" aria-hidden="true" />

              <span className="ah-card-tag">Academic Background</span>
              <h2 className="ah-card-title">Education</h2>

              <div className="ah-edu-list">
                {education.map((item) => (
                  <div key={item.title} className="ah-edu-item">
                    <div className="ah-edu-row">
                      <p className="ah-edu-title">{item.title}</p>
                      <span className="ah-edu-period">{item.period}</span>
                    </div>
                    <p className="ah-edu-desc">{item.description}</p>
                  </div>
                ))}
              </div>
            </article>

            {/* Founder story card */}
            <article className="ah-card">
              <div className="ah-card-grid" aria-hidden="true" />
              <div className="ah-card-glow ah-card-glow-br" aria-hidden="true" />

              <span className="ah-card-tag">Origin Story</span>
              <h2 className="ah-card-title">Founder Story</h2>

              <p className="ah-story-body">
                {devMind.name} started as a bold idea: build high-impact software that is not just functional, but strategically valuable. From freelance beginnings to startup leadership, the mission has stayed clear — engineer products that unlock measurable business outcomes.
              </p>

              <div className="ah-vision-block">
                <p className="ah-vision-label">Vision</p>
                <p className="ah-vision-text">{devMind.vision}</p>
              </div>

              <div className="ah-pillars">
                {[
                  { label: "Security-first engineering mindset", icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /> },
                  { label: "Scalable, maintainable architecture", icon: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></> },
                  { label: "Startup speed with production quality", icon: <><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></> },
                ].map(({ label, icon }) => (
                  <div key={label} className="ah-pillar">
                    <span className="ah-pillar-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">{icon}</svg>
                    </span>
                    {label}
                  </div>
                ))}
              </div>
            </article>

          </div>
        </Container>
      </section>
    </>
  );
}