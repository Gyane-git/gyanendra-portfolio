import { devMind } from "@/data/site";

export default function Services() {
  return (
    <div className="glass-card p-6">
      <h3 className="title text-xl">Services</h3>
      <ul className="mt-4 space-y-3">
        {devMind.services.map((service) => (
          <li key={service} className="muted border border-white/10 rounded-lg px-4 py-3 bg-white/5">
            {service}
          </li>
        ))}
      </ul>
    </div>
  );
}
