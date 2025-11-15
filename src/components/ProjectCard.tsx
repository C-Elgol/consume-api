// components/ProjectCard.tsx
import { Card } from "./ui/Card";
import Image from "next/image";
import Link from "next/link";

interface Project {
  title: string;
  description: string;
  image: string | null;
  tech: string[];
  live?: string;
  repo?: string;
}

export const ProjectCard = ({ project }: { project: Project }) => {
  const imageSrc = project.image || "/images/placeholder.jpg";

  return (
    <Card className="overflow-hidden transition-transform hover:scale-[1.02]">
      <div className="relative aspect-video bg-gray-100">
        <Image
          src={imageSrc}
          alt={project.title}
          fill
          className="object-cover"
          unoptimized // if images are external
        />
      </div>
      <div className="p-6">
        <h3 className="mb-2 text-xl font-semibold">{project.title}</h3>
        <p className="mb-4 text-muted-foreground">{project.description}</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {(project.tech || []).map((t) => (
            <span
              key={t}
              className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-800"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-4 text-sm">
          {project.live && (
            <Link
              href={project.live}
              target="_blank"
              className="text-blue-600 hover:underline"
            >
              Live Demo
            </Link>
          )}
          {project.repo && (
            <Link
              href={project.repo}
              target="_blank"
              className="text-blue-600 hover:underline"
            >
              Source
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
};