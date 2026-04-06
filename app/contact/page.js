import Link from "next/link";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/app/contact/components/ContactForm";
import { profile, socialLinks } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Contact Gyanendra Sah for freelance, startup, and software collaboration.",
};

export default function ContactPage() {
  return (
    <section className="section-space">
      <Container>
        <SectionTitle
          eyebrow="Contact"
          title="Let Us Build Something Scalable Together"
          description="Reach out for web development, DevOps support, security-conscious implementation, or startup collaboration."
        />

        <div className="grid-2 mt-8">
          <ContactForm />
          <aside className="glass-card p-6 space-y-5">
            <div>
              <h3 className="title text-xl">Direct Contact</h3>
              <p className="muted mt-3">Email: {profile.email}</p>
              <p className="muted mt-1">Phone: {profile.phone}</p>
              <p className="muted mt-1">Location: {profile.location}</p>
            </div>

            <div>
              <h4 className="title text-base">Social Links</h4>
              <div className="flex flex-wrap gap-3 mt-3">
                {socialLinks.map((social) => (
                  <Link key={social.label} href={social.href} target="_blank" className="glow-btn secondary text-sm">
                    {social.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border border-white/10 rounded-xl p-4 bg-white/5">
              <h4 className="title text-base">Availability</h4>
              <p className="muted mt-2">Open for freelance projects, startup collaborations, and technical consulting.</p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
