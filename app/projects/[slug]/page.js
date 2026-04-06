import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { projects } from "@/data/projects";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <section className="section-space">
      <Container>
        <Link href="/projects" className="glow-link muted">
          Back to Projects
        </Link>
        <article className="glass-card p-7 md:p-10 mt-4">
          <p className="kicker">{project.category}</p>
          <h1 className="title text-2xl md:text-5xl mt-3">{project.title}</h1>
          <p className="muted mt-4 text-base md:text-lg leading-relaxed">{project.summary}</p>
          <div className="relative h-52 md:h-72 w-full mt-6 rounded-2xl overflow-hidden border border-white/15">
            <Image src={project.image} alt={`${project.title} screenshot`} fill className="object-cover" />
          </div>

          <div className="grid-3 mt-8">
            <div className="glass-card p-5 bg-white/5">
              <h2 className="title text-base">Problem</h2>
              <p className="muted mt-2">{project.problem}</p>
            </div>
            <div className="glass-card p-5 bg-white/5">
              <h2 className="title text-base">Solution</h2>
              <p className="muted mt-2">{project.solution}</p>
            </div>
            <div className="glass-card p-5 bg-white/5">
              <h2 className="title text-base">Result</h2>
              <p className="muted mt-2">{project.result}</p>
            </div>
          </div>

          <div className="mt-7">
            <h3 className="title text-xl">Tech Stack</h3>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.stack.map((tag) => (
                <span key={tag} className="text-sm border border-white/20 rounded-full px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.demo} target="_blank" className="glow-btn" rel="noreferrer">
              Live Demo
            </a>
            <Link href="/contact" className="glow-btn secondary">
              Discuss Similar Project
            </Link>
          </div>
        </article>
      </Container>
    </section>
  );
}
