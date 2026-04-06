import Container from "@/components/Container";
import SkillCategory from "@/app/skills/components/SkillCategory";
import { skills } from "@/data/skills";

export const metadata = {
  title: "Skills",
  description: "Technical skills in frontend, backend, tools, and cybersecurity.",
};

export default function SkillsPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400&display=swap');

        .sp-root { font-family: 'DM Sans', sans-serif; padding: clamp(4rem,8vw,7rem) 0; }

        /* ── Header ── */
        .sp-eyebrow {
          font-family: 'Syne', sans-serif;
          font-size: .65rem; font-weight: 700;
          letter-spacing: .28em; text-transform: uppercase;
          color: #c8ff3e;
          display: inline-flex; align-items: center; gap: 10px;
          margin-bottom: 1.25rem;
        }
        .sp-eyebrow::before { content: ''; width: 28px; height: 1px; background: #c8ff3e; }

        .sp-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2rem, 5vw, 3.75rem);
          letter-spacing: -.035em; line-height: .97;
          color: #0a0a0f; margin-bottom: 1rem;
        }
        .sp-desc {
          font-size: clamp(.9rem, 1.5vw, 1.05rem);
          font-weight: 300; line-height: 1.75;
          color: #6b6b7a; max-width: 560px;
          margin-bottom: clamp(2.5rem, 5vw, 4rem);
        }

        /* ── Grid ── */
        .sp-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }
        @media (max-width: 768px) { .sp-grid { grid-template-columns: 1fr; } }
      `}</style>

      <section className="sp-root">
        <Container>
          <p className="sp-eyebrow">Skill Matrix</p>
          <h1 className="sp-title">Engineering, Delivery<br />& Security Capabilities</h1>
          <p className="sp-desc">
            Interactive progress indicators reflecting practical experience across modern development and cybersecurity domains.
          </p>

          <div className="sp-grid">
            {skills.map((group) => (
              <SkillCategory key={group.category} group={group} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}