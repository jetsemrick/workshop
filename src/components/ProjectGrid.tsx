import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Avallon",
    description:
      "Co-founded a YC-backed startup automating insurance claims. Raised $4.6M in seed funding.",
    href: "https://avallon.ai",
    mark: (
      <Image src="/avallon-mark.svg" alt="" width={24} height={24} unoptimized />
    ),
  },
  {
    title: "Bailey",
    description:
      "A digital flowing tool for tracking arguments during competitive debate.",
    href: "https://bailey.jetsemrick.com",
    mark: (
      <Image
        src="/bailey-mark.svg"
        alt=""
        width={24}
        height={24}
        className="size-6 object-contain"
        unoptimized
      />
    ),
  },
];

export function ProjectGrid() {
  return (
    <ul className="space-y-6">
      {projects.map(({ title, description, href, mark }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span className="size-6 shrink-0">{mark}</span>
            <div>
              <h3 className="flex items-center gap-1 font-medium">
                <span className="underline-offset-4 group-hover:underline">
                  {title}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  className="text-foreground/60 group-hover:text-foreground"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-foreground/70">
                {description}
              </p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
