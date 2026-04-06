import Link from "next/link";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Services from "@/app/devmind/components/Services";
import Vision from "@/app/devmind/components/Vision";

export const metadata = {
  title: "DevMind Solution",
  description: "DevMind Solution services, philosophy, and founder-driven software vision.",
};

export default function DevmindPage() {
  return (
    <section className="section-space">
      <Container>
        <SectionTitle
          eyebrow="Startup Profile"
          title="DevMind Solution"
          description="A startup software development company focused on business growth, modern engineering, and secure digital experiences."
        />

        <div className="grid-2 mt-8">
          <Services />
          <Vision />
        </div>

        <div className="glass-card p-6 mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="title text-xl">Build Your Next Product With DevMind Solution</h3>
            <p className="muted mt-2">Let us turn your business requirements into scalable software with clear ROI.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact" className="glow-btn">
              Hire Me
            </Link>
            <Link href="/projects" className="glow-btn secondary">
              View Work
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
