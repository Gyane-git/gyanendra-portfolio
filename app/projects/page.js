import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import ProjectFilter from "@/app/projects/components/ProjectFilter";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects",
  description: "Project portfolio with dynamic detail pages and case-study format.",
};

export default function ProjectsPage() {
  return (
    <section className="section-space">
      <Container>
        <SectionTitle
          eyebrow="Project Library"
          title="Case Studies"
          description="Explore product builds with clear problem, solution, and result narratives."
        />
        <div className="mt-8">
          <ProjectFilter projects={projects} />
        </div>
      </Container>
    </section>
  );
}
