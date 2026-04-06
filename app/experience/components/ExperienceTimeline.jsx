import { experiences } from "@/data/experience";

export default function ExperienceTimeline() {
  return (
    <div className="glass-card p-6 md:p-8 mt-8 timeline">
      {experiences.map((item) => (
        <article className="timeline-item" key={item.role + item.organization}>
          <div className="flex flex-wrap justify-between gap-3 items-start">
            <div>
              <h3 className="title text-lg">{item.role}</h3>
              <p className="text-cyan-200 text-sm mt-1">{item.organization}</p>
            </div>
            <span className="text-xs muted">{item.period}</span>
          </div>
          <p className="muted mt-3 leading-relaxed">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
