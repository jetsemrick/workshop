import { Github, Linkedin, Twitter } from "lucide-react";

import { ProjectGrid } from "@/components/ProjectGrid";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="space-y-6">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl text-foreground">
          Jet Semrick
        </h1>
        <p className="max-w-2xl text-lg text-foreground/60 leading-relaxed">
          I&apos;m a software engineer and debate teacher. Currently, I&apos;m a field engineer at SpaceX Super Intelligence via acquisition of Cursor. Previously, I co-founded Avallon (YCombinator X25) and coached policy debate at the Taipei American School. I studied computer science at the University of Kansas and Cornell Tech.
        </p>
        <div className="flex gap-4">
          <a
            href="https://github.com/jetsemrick"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
          >
            <Github size={18} />
            <span>GitHub</span>
          </a>
          <a
            href="https://x.com/jetsemrick"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
          >
            <Twitter size={18} />
            <span>Twitter</span>
          </a>
          <a
            href="https://www.linkedin.com/in/jetsemrick"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
          >
            <Linkedin size={18} />
            <span>LinkedIn</span>
          </a>
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-xl font-medium text-foreground">Projects</h2>
        <ProjectGrid />
      </section>
    </div>
  );
}
