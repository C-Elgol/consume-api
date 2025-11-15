import { Section } from "@/components/ui/Section";

export default function About() {
  return (
    <Section>
      <h1 className="mb-8 text-4xl font-bold">About Me</h1>
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <p>
          I’m a passionate developer with X years of experience building
          scalable web applications...
        </p>
        {/* Add skills, timeline, etc. */}
      </div>
    </Section>
  );
}