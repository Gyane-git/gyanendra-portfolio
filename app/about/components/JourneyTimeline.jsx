import Container from "@/components/Container";
import { milestones } from "@/data/experience";

export default function JourneyTimeline() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400&display=swap');

        .jt-root { font-family: 'DM Sans', sans-serif; padding: 0 0 clamp(4rem,8vw,7rem); }

        /* ── Header ── */
        .jt-header { margin-bottom: clamp(3rem,6vw,4.5rem); }
        .jt-eyebrow {
          font-family: 'Syne', sans-serif;
          font-size: .65rem; font-weight: 700;
          letter-spacing: .28em; text-transform: uppercase;
          color: #c8ff3e;
          display: inline-flex; align-items: center; gap: 10px;
          margin-bottom: 1.25rem;
        }
        .jt-eyebrow::before { content: ''; width: 28px; height: 1px; background: #c8ff3e; }
        .jt-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2rem, 5vw, 3.75rem);
          letter-spacing: -.035em; line-height: .97;
          color: #0a0a0f;
          margin-bottom: 1rem;
        }
        .jt-desc {
          font-size: clamp(.9rem,1.5vw,1.05rem);
          font-weight: 300; line-height: 1.75;
          color: #6b6b7a; max-width: 480px;
        }

        /* ── Outer shell ── */
        .jt-shell {
          background: #0a0a0f;
          border-radius: 24px;
          padding: clamp(2rem,4vw,3.5rem) clamp(1.5rem,4vw,3.5rem);
          position: relative; overflow: hidden;
          isolation: isolate;
        }
        .jt-shell-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(200,255,62,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,255,62,.03) 1px, transparent 1px);
          background-size: 44px 44px;
          pointer-events: none;
        }
        .jt-shell-glow {
          position: absolute; width: 600px; height: 500px;
          top: -200px; right: -200px;
          background: radial-gradient(ellipse, rgba(200,255,62,.07) 0%, transparent 60%);
          pointer-events: none;
        }
        .jt-shell-glow2 {
          position: absolute; width: 400px; height: 400px;
          bottom: -150px; left: -100px;
          background: radial-gradient(ellipse, rgba(200,255,62,.05) 0%, transparent 65%);
          pointer-events: none;
        }

        /* ── Timeline track ── */
        .jt-track {
          position: relative;
          display: flex; flex-direction: column;
          gap: 0;
        }

        /* vertical line */
        .jt-track::before {
          content: '';
          position: absolute;
          left: 68px;
          top: 12px; bottom: 12px;
          width: 1px;
          background: linear-gradient(to bottom,
            transparent 0%,
            rgba(200,255,62,.25) 8%,
            rgba(200,255,62,.25) 92%,
            transparent 100%
          );
        }
        @media (max-width: 560px) {
          .jt-track::before { left: 42px; }
        }

        /* ── Single item ── */
        .jt-item {
          display: grid;
          grid-template-columns: 68px 1fr;
          gap: 0 2rem;
          padding: 1.75rem 0;
          border-bottom: 1px solid rgba(245,243,238,.05);
          position: relative;
          transition: background .25s;
          border-radius: 12px;
          margin: 0 -1rem;
          padding-left: 1rem; padding-right: 1rem;
        }
        .jt-item:last-child { border-bottom: none; }
        .jt-item:hover { background: rgba(200,255,62,.03); }
        @media (max-width: 560px) {
          .jt-item { grid-template-columns: 42px 1fr; gap: 0 1.25rem; }
        }

        /* year col */
        .jt-year-col {
          display: flex; flex-direction: column; align-items: center;
          padding-top: 2px;
          position: relative;
        }
        .jt-year {
          font-family: 'Syne', sans-serif;
          font-size: .7rem; font-weight: 800;
          letter-spacing: .06em;
          color: #c8ff3e;
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          line-height: 1;
        }

        /* dot */
        .jt-dot {
          position: absolute; top: 0; right: -2px;
          width: 13px; height: 13px; border-radius: 50%;
          background: #0a0a0f;
          border: 2px solid rgba(200,255,62,.5);
          z-index: 1;
          transition: border-color .25s, box-shadow .25s;
        }
        .jt-item:hover .jt-dot {
          border-color: #c8ff3e;
          box-shadow: 0 0 14px rgba(200,255,62,.5);
        }
        .jt-dot-inner {
          position: absolute; inset: 2px;
          border-radius: 50%;
          background: rgba(200,255,62,0);
          transition: background .25s;
        }
        .jt-item:hover .jt-dot-inner { background: #c8ff3e; }

        /* content col */
        .jt-content { padding-top: 0; }
        .jt-item-tag {
          font-family: 'Syne', sans-serif;
          font-size: .58rem; font-weight: 700;
          letter-spacing: .18em; text-transform: uppercase;
          color: rgba(200,255,62,.55);
          background: rgba(200,255,62,.07);
          border: 1px solid rgba(200,255,62,.12);
          padding: .2rem .65rem;
          border-radius: 999px;
          display: inline-block;
          margin-bottom: .65rem;
        }
        .jt-item-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1rem, 2vw, 1.2rem);
          font-weight: 700; letter-spacing: -.015em;
          color: #fff; line-height: 1.2;
          margin-bottom: .6rem;
        }
        .jt-item-detail {
          font-size: .875rem; font-weight: 300;
          color: rgba(245,243,238,.42);
          line-height: 1.75;
          max-width: 560px;
        }

        /* index number ghost */
        .jt-index {
          position: absolute; right: 1rem; top: 1.5rem;
          font-family: 'Syne', sans-serif;
          font-weight: 800; font-size: 3.5rem;
          letter-spacing: -.06em; line-height: 1;
          color: rgba(245,243,238,.03);
          user-select: none; pointer-events: none;
          transition: color .25s;
        }
        .jt-item:hover .jt-index { color: rgba(200,255,62,.06); }

        /* ── Bottom stat bar ── */
        .jt-stats {
          display: flex; gap: 1px;
          margin-top: 2.5rem;
          background: rgba(245,243,238,.06);
          border-radius: 14px;
          overflow: hidden;
        }
        .jt-stat {
          flex: 1; padding: 1.1rem 1.25rem;
          background: rgba(245,243,238,.03);
          text-align: center;
          transition: background .2s;
        }
        .jt-stat:hover { background: rgba(200,255,62,.05); }
        .jt-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 1.5rem; font-weight: 800;
          color: #c8ff3e; display: block; line-height: 1;
        }
        .jt-stat-lbl {
          font-size: .65rem; font-weight: 300;
          color: rgba(245,243,238,.28);
          letter-spacing: .1em; text-transform: uppercase;
          display: block; margin-top: .3rem;
        }
      `}</style>

      <section className="jt-root">
        <Container>

          {/* Header */}
          <div className="jt-header">
            <p className="jt-eyebrow">Career Milestones</p>
            <h2 className="jt-title">The Journey</h2>
            <p className="jt-desc">A focused path across development, DevOps, and cybersecurity learning.</p>
          </div>

          {/* Dark shell */}
          <div className="jt-shell">
            <div className="jt-shell-grid" aria-hidden="true" />
            <div className="jt-shell-glow"  aria-hidden="true" />
            <div className="jt-shell-glow2" aria-hidden="true" />

            <div className="jt-track">
              {milestones.map((item, i) => (
                <div className="jt-item" key={item.year + item.title}>

                  {/* Year col */}
                  <div className="jt-year-col">
                    <span className="jt-year">{item.year}</span>
                    <div className="jt-dot"><div className="jt-dot-inner" /></div>
                  </div>

                  {/* Content */}
                  <div className="jt-content">
                    <span className="jt-item-tag">Milestone {String(i + 1).padStart(2, "0")}</span>
                    <h3 className="jt-item-title">{item.title}</h3>
                    <p className="jt-item-detail">{item.detail}</p>
                  </div>

                  {/* Ghost index */}
                  <span className="jt-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>

            {/* Stat bar */}
            <div className="jt-stats">
              {[
                [milestones.length + "+", "Milestones"],
                ["3+", "Years Active"],
                ["Full-Stack", "Discipline"],
                ["Open", "To Work"],
              ].map(([num, lbl]) => (
                <div className="jt-stat" key={lbl}>
                  <span className="jt-stat-num">{num}</span>
                  <span className="jt-stat-lbl">{lbl}</span>
                </div>
              ))}
            </div>
          </div>

        </Container>
      </section>
    </>
  );
}