import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <article className="glass-card p-5 h-full hover:-translate-y-1 transition">
      <div className="relative h-40 w-full rounded-xl overflow-hidden border border-white/10">
        <Image src={project.image} alt={project.title} fill className="object-cover" />
      </div>
      <p className="kicker">{project.category}</p>
      <h3 className="title text-xl mt-2">{project.title}</h3>
      <p className="muted mt-3 leading-relaxed">{project.summary}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {project.stack.slice(0, 4).map((tag) => (
          <span key={tag} className="text-xs border border-white/20 rounded-full px-3 py-1 text-cyan-100">
            {tag}
          </span>
        ))}
      </div>
      <Link href={`/projects/${project.slug}`} className="inline-flex mt-5 glow-link text-cyan-200">
        View Project Case Study
      </Link>
    </article>
  );
}
