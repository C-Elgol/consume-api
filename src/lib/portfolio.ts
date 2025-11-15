// // lib/portfolio.ts
// import api from "./api";
// import { fallbackProjects } from "./data";

// export type Portfolio = {
//   id: number;
//   title: string;
//   description: string;
//   image: string | null;
//   project_url: string | null;
//   technologies: string[];
//   github_url: string | null;
// };

// export type ProjectCardProps = {
//   title: string;
//   description: string;
//   image: string | null;
//   tech: string[];
//   live?: string;
//   repo?: string;
// };

// // Fetch + map
// export async function getPortfolios(): Promise<ProjectCardProps[]> {
//   try {
//     const { data } = await api.get<Portfolio[]>("/api/portfolio/portfolios/");
//     return data.map((p) => ({
//       title: p.title,
//       description: p.description,
//       image: p.image,
//       tech: p.technologies,
//       live: p.project_url || undefined,
//       repo: p.github_url || undefined,
//     }));
//   } catch (error) {
//     console.error("Failed to fetch portfolios:", error);
//     return fallbackProjects.map((p) => ({
//       title: p.title,
//       description: p.description,
//       image: p.image,
//       tech: p.tech,
//     }));
//   }
// }