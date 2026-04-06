import { devMind } from "@/data/site";

export default function Vision() {
  return (
    <div className="glass-card p-6">
      <h3 className="title text-xl">Philosophy, Vision & Mission</h3>
      <div className="space-y-4 mt-4 muted leading-relaxed">
        <p>
          <span className="text-cyan-200">Philosophy:</span> {devMind.philosophy}
        </p>
        <p>
          <span className="text-cyan-200">Vision:</span> {devMind.vision}
        </p>
        <p>
          <span className="text-cyan-200">Mission:</span> {devMind.mission}
        </p>
      </div>
    </div>
  );
}
