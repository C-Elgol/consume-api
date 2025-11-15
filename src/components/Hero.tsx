import { Button } from "./ui/Button";
import Link from "next/link";

export const Hero = () => (
  <section className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center md:px-12 lg:px-24">
    <h1 className="text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
      Hi, I’m <span className="text-blue-600">Your Name</span>
    </h1>
    <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
      Full-Stack Developer • UI/UX Enthusiast • Building pixel-perfect,
      performant web experiences.
    </p>
    <div className="flex flex-col gap-4 sm:flex-row">
      <Button asChild>
        <Link href="/projects">View Projects</Link>
      </Button>
      <Button variant="secondary" asChild>
        <Link href="/contact">Get in Touch</Link>
      </Button>
    </div>
  </section>
);