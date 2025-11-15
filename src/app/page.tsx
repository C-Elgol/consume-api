// src/app/page.tsx
import { Hero } from "@/components/Hero";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { fallbackProjects } from "@/lib/data";

import Link from "next/link";

export default async function Home() {
  // Backend fetch
  let projects = fallbackProjects;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}api/portfolio/portfolios`, {
      method: "GET",
      next: { revalidate: 10 }, // ISR caching (optional)
    });

    if (res.ok) {
      projects = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch projects. Using fallback.");
  }

  return (
    <>
      {/* Hero 2FA Section */}
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
        <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">SecureAuth</h1>
          <div className="space-x-4">
            <Link
              href="/login"
              className="bg-white text-indigo-600 px-6 py-2 rounded-full font-semibold hover:scale-105 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="border-2 border-white px-6 py-2 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition"
            >
              Register
            </Link>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-6xl font-bold mb-6">Secure Login with 2FA</h2>
          <p className="text-xl mb-12 max-w-3xl mx-auto">
            Enterprise-grade authentication with email verification, JWT tokens, and automatic refresh.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white/10 backdrop-blur p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">2FA Protection</h3>
              <p>Email code verification on every login</p>
            </div>
            <div className="bg-white/10 backdrop-blur p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">JWT Tokens</h3>
              <p>Secure, stateless authentication</p>
            </div>
            <div className="bg-white/10 backdrop-blur p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">Auto Refresh</h3>
              <p>Never log out unexpectedly</p>
            </div>
          </div>
        </div>
      </div>

      {/* Existing Hero Component */}
      <Hero />

      {/* Projects Section */}
      <Section id="projects">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          Featured Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project: any, i: number) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </Section>
    </>
  );
}
