"use client";

import Link from "next/link";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import HeroTitleRotator from "@/components/HeroTitleRotator";
import RevealOnScroll from "@/components/RevealOnScroll";
import { profile, socialLinks } from "@/data/site";
import { projects } from "@/data/projects";

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <style>{`
        .hero-section {
          background: linear-gradient(135deg, var(--bg) 0%, var(--bg-soft) 100%);
          padding: clamp(4rem, 10vw, 8rem) 0;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .hero-kicker {
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 1rem;
          display: inline-block;
        }

        .hero-title {
          font-size: clamp(2.5rem, 8vw, 5rem);
          font-weight: 800;
          line-height: 1.1;
          color: var(--text);
          margin-bottom: 1.5rem;
        }

        .hero-subtitle {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--muted);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .hero-description {
          font-size: 1.125rem;
          color: var(--muted);
          margin-bottom: 2.5rem;
          line-height: 1.7;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 3rem;
        }

        .hero-socials {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .hero-social-link {
          color: var(--muted);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 0.5rem 1rem;
          border-radius: var(--radius);
          transition: all 0.2s ease;
          position: relative;
        }

        .hero-social-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 100%;
          height: 2px;
          background: var(--primary);
          transition: right 0.3s ease;
        }

        .hero-social-link:hover {
          color: var(--primary);
          background: rgba(37, 99, 235, 0.05);
        }

        .hero-social-link:hover::after {
          right: 0;
        }

        .projects-section {
          padding: 5rem 0;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .project-card {
          background: var(--card);
          border-radius: var(--radius);
          padding: 2rem;
          transition: all 0.3s ease;
          border: 1px solid var(--line);
          text-decoration: none;
          color: inherit;
          display: block;
        }

        .project-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--primary);
        }

        .project-number {
          font-size: 3rem;
          font-weight: 800;
          color: rgba(37, 99, 235, 0.1);
          line-height: 1;
          margin-bottom: -0.5rem;
          transition: color 0.3s ease;
        }

        .project-card:hover .project-number {
          color: rgba(37, 99, 235, 0.3);
        }

        .project-category {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .project-title {
          font-size: 1.25rem;
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .project-description {
          color: var(--muted);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .project-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary);
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .project-link:hover {
          gap: 0.75rem;
        }

        .project-link svg {
          width: 16px;
          height: 16px;
          transition: transform 0.2s ease;
        }

        .project-card:hover .project-link svg {
          transform: translateX(2px);
        }

        .value-section {
          background: var(--bg-soft);
          padding: clamp(4rem, 8vw, 6rem) 0;
        }

        .value-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (max-width: 768px) {
          .value-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .value-text h2 {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: var(--text);
        }

        .value-highlight {
          color: var(--primary);
        }

        .value-description {
          color: var(--muted);
          font-size: 1.125rem;
          line-height: 1.7;
        }

        .value-description p {
          margin-bottom: 1rem;
        }

        .value-description p:last-child {
          margin-bottom: 0;
        }

        .hero-decoration {
          position: absolute;
          top: 20%;
          right: 10%;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, transparent 70%);
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .value-decoration {
          position: absolute;
          bottom: 10%;
          left: 5%;
          width: 150px;
          height: 150px;
          border-radius: 50%;
          border: 2px solid rgba(37, 99, 235, 0.1);
          animation: rotate 20s linear infinite;
        }

        .value-decoration::before {
          content: '';
          position: absolute;
          top: 20px;
          left: 20px;
          right: 20px;
          bottom: 20px;
          border-radius: 50%;
          border: 1px solid rgba(37, 99, 235, 0.05);
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-decoration animate-pulse-subtle" aria-hidden="true" />
        <Container>
          <div className="hero-content animate-fade-in-up">
            <span className="hero-kicker">Full-Stack Developer</span>
            <h1 className="hero-title">
              Hi, I'm {profile.name}
            </h1>
            <div className="hero-subtitle">
              <HeroTitleRotator />
            </div>
            <p className="hero-description">
              {profile.tagline}
            </p>

            <div className="hero-buttons">
              <Link href={profile.resumePath} className="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 16l-4-4h3V4h2v8h3l-4 4z"/>
                  <path d="M4 20h16"/>
                </svg>
                Download Resume
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Get In Touch →
              </Link>
            </div>

            <div className="hero-socials">
              {socialLinks.map((social) => (
                <Link key={social.label} href={social.href} target="_blank" className="hero-social-link">
                  {social.label}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Projects Section */}
      <section className="projects-section">
        <Container>
          <RevealOnScroll>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="hero-kicker" style={{ display: 'block', marginBottom: '1rem' }}>
                Featured Work
              </span>
              <h2 className="section-title">Selected Projects</h2>
              <p className="section-subtitle">
                From management systems to data and AI projects, each build focuses on measurable value and scalable architecture.
              </p>
            </div>
          </RevealOnScroll>

          <div className="projects-grid">
            {featured.map((project, i) => (
              <RevealOnScroll key={project.slug}>
                <Link href={`/projects/${project.slug}`} className="project-card">
                  <div className="project-number">0{i + 1}</div>
                  <p className="project-category">{project.category}</p>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.summary}</p>
                  <span className="project-link">
                    View Project
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7v10"/>
                    </svg>
                  </span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* Value Section */}
      <section className="value-section">
        <div className="value-decoration" aria-hidden="true" />
        <Container>
          <RevealOnScroll>
            <div className="value-content">
              <div className="value-text">
                <h2>
                  Engineering That <span className="value-highlight">Drives</span> Growth
                </h2>
              </div>
              <div className="value-description">
                <p>
                  I design and build websites, systems, and digital products that balance user experience, performance, and maintainability.
                </p>
                <p>
                  With DevOps and cybersecurity awareness integrated into development, projects are delivered with stronger reliability and confidence.
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}