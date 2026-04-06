import AboutHero from "@/app/about/components/AboutHero";
import JourneyTimeline from "@/app/about/components/JourneyTimeline";

export const metadata = {
  title: "About",
  description: "About Gyanendra Sah: education, story, experience, and career milestones.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <JourneyTimeline />
    </>
  );
}
