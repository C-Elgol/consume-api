import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { fallbackProjects } from "@/lib/data";
import { fetchPortfolios } from "@/lib/api/portfolio.api";

export default async function Projects() {
  let projects = fallbackProjects;

  const apiProjects = await fetchPortfolios();
  if (apiProjects.length) projects = apiProjects;

  return (
    <Section>
      <h1 className="text-center text-4xl font-bold mb-12">All Projects</h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.id || i} project={{ ...p, tech: p.technologies }} />
        ))}
      </div>
    </Section>
  );
}
