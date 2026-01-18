import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { GitHubStats } from "@/components/GitHubStats";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GitHubStats />
      <Footer />
    </main>
  );
}
