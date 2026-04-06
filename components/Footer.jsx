import Link from "next/link";
import Container from "@/components/Container";
import { profile, socialLinks } from "@/data/site";

const navLinks = [
  { href: "/about",      label: "About" },
  { href: "/skills",     label: "Skills" },
  { href: "/projects",   label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/devmind",    label: "DevMind" },
  { href: "/contact",    label: "Contact" },
];

const services = [
  "Full-Stack Development",
  "System Architecture",
  "DevOps & CI/CD",
  "Cybersecurity Consulting",
  "AI & Data Products",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        .footer {
          background: var(--bg-soft);
          border-top: 1px solid var(--line);
          padding: 4rem 0 2rem;
          margin-top: 4rem;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .footer-brand h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .footer-brand p {
          color: var(--muted);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .footer-socials {
          display: flex;
          gap: 1rem;
        }

        .footer-social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--card);
          color: var(--text);
          text-decoration: none;
          transition: all 0.2s ease;
          border: 1px solid var(--line);
        }

        .footer-social-link:hover {
          background: var(--primary);
          color: white;
          transform: translateY(-2px);
        }

        .footer-section h4 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-link {
          margin-bottom: 0.5rem;
        }

        .footer-link a {
          color: var(--muted);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-link a:hover {
          color: var(--primary);
        }

        .footer-services {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-service {
          color: var(--muted);
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .footer-bottom {
          border-top: 1px solid var(--line);
          padding-top: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-copyright {
          color: var(--muted);
          font-size: 0.875rem;
        }

        .footer-credits {
          color: var(--muted);
          font-size: 0.875rem;
        }

        .footer-credits a {
          color: var(--primary);
          text-decoration: none;
        }

        .footer-credits a:hover {
          text-decoration: underline;
        }

        @media (max-width: 640px) {
          .footer-bottom {
            flex-direction: column;
            text-align: center;
            gap: 1rem;
          }
        }
      `}</style>

      <footer className="footer">
        <Container>
          <div className="footer-content">
            <div className="footer-brand">
              <h3>{profile.name}</h3>
              <p>
                Full-stack developer passionate about creating scalable solutions
                that drive business growth through technology.
              </p>
              <div className="footer-socials">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    className="footer-social-link"
                    aria-label={social.label}
                  >
                    <span style={{ fontSize: '1.2rem' }}>
                      {social.label === 'GitHub' && '🐙'}
                      {social.label === 'LinkedIn' && '💼'}
                      {social.label === 'Twitter' && '🐦'}
                      {social.label === 'Email' && '✉️'}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="footer-section">
              <h4>Navigation</h4>
              <ul className="footer-links">
                {navLinks.map((link) => (
                  <li key={link.href} className="footer-link">
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h4>Services</h4>
              <ul className="footer-services">
                {services.map((service) => (
                  <li key={service} className="footer-service">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h4>Contact</h4>
              <ul className="footer-links">
                <li className="footer-link">
                  <Link href="/contact">Get In Touch</Link>
                </li>
                <li className="footer-link">
                  <Link href={profile.resumePath} target="_blank">Resume</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">
              © {year} {profile.name}. All rights reserved.
            </p>
            <p className="footer-credits">
              Built with ❤️ using Next.js
            </p>
          </div>
        </Container>
      </footer>
    </>
  );
}