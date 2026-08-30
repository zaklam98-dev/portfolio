import Image from "next/image";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  size?: "large" | "small";
  /** Overrides the image's default 4:3 aspect ratio — e.g. a wide banner
   * ratio for a single featured card. */
  imageAspectClass?: string;
  /** Overrides the image's default centered object-position — e.g. to
   * re-center a wide banner crop on its subject at a tighter mobile ratio. */
  imageObjectPositionClass?: string;
  /** Lets the description span the card's full width instead of the
   * default `max-w-md` — for a single wide featured card, where that cap
   * otherwise leaves an oddly narrow text column under a full-width image. */
  wideDescription?: boolean;
};

export default function ProjectCard({
  project,
  size = "large",
  imageAspectClass = "aspect-[4/3]",
  imageObjectPositionClass = "object-center",
  wideDescription = false,
}: ProjectCardProps) {
  const titleSize =
    size === "large" ? "text-xl md:text-2xl" : "text-lg md:text-xl";

  return (
    <Link
      href={project.href}
      className="group block p-6 transition-colors duration-200 hover:bg-surface/60 md:p-10"
    >
      <div className="relative overflow-hidden rounded-xl">
        <Image
          src={project.image}
          alt={project.title}
          width={project.imageWidth}
          height={project.imageHeight}
          className={`${imageAspectClass} ${imageObjectPositionClass} w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
        {project.comingSoon && (
          <span className="absolute bottom-4 left-4 inline-flex items-center rounded-full bg-bg px-4 py-2 text-sm font-medium text-ink shadow-md">
            Coming soon
          </span>
        )}
      </div>

      <div className="mt-6">
        {project.number && (
          <p className="text-[13px] font-bold tracking-[0.1em] text-teal">
            {project.number}
          </p>
        )}
        <h3
          className={`mt-2 font-heading font-bold uppercase tracking-tight text-ink ${titleSize}`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-3 text-base leading-relaxed text-body ${
            wideDescription ? "" : "max-w-md"
          }`}
        >
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {project.tags.map((tag) => (
            <Tag key={tag} variant="outline">
              {tag}
            </Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
