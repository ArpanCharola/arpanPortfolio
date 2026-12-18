import Image from "next/image";
import type { Project } from "@/data/projects";

export const cardBg = ["bg-card-1", "bg-card-2", "bg-card-3", "bg-card-4", "bg-card-5"] as const;

export function cardIndex(i: number) {
  return i % 5;
}

type Props = {
  project: Project;
  index: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export default function ProjectCover({ project, index, className = "", priority, sizes }: Props) {
  const n = cardIndex(index);
  const onColor = { color: `var(--card-${n + 1}-on)` };
  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl ${cardBg[n]} ${className}`}
      style={onColor}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority={priority}
          sizes={sizes ?? "(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-6" aria-hidden="true">
          <span className="font-mono text-xs uppercase tracking-widest opacity-70">
            {project.status === "coming-soon" ? "In progress" : "Project"}
          </span>
          <span className="font-display text-[7rem] leading-none font-bold tracking-tight md:text-[9rem]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
}
