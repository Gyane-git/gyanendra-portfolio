import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import ExperienceTimeline from "@/app/experience/components/ExperienceTimeline";

export const metadata = {
  title: "Experience",
  description: "Timeline of internship, freelance, startup, and founder experience.",
};

export default function ExperiencePage() {
  return (
    <section className="section-space">
      <Container>
        <SectionTitle
          eyebrow="Experience"
          title="Leadership, Delivery, and Startup Execution"
          description="A timeline-driven overview of freelance projects, founder leadership, and continuous learning in DevOps and cybersecurity."
        />
        <ExperienceTimeline />
      </Container>
    </section>
  );
}
