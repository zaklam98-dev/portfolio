import Eyebrow from "@/components/ui/Eyebrow";

type PhaseSectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Override the title's text-size classes — defaults to `text-4xl md:text-5xl`. */
  titleClassName?: string;
};

export default function PhaseSectionHeader({
  eyebrow,
  title,
  subtitle,
  titleClassName,
}: PhaseSectionHeaderProps) {
  return (
    <div>
      <Eyebrow variant="teal">{eyebrow}</Eyebrow>
      <h2
        className={`mt-4 font-heading font-extrabold text-ink ${
          titleClassName ?? "text-4xl md:text-5xl"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg font-semibold text-ink md:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
