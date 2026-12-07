import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h2" | "h3";
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const center = align === "center";
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <Tag
        className={`text-3xl leading-tight font-bold tracking-tight sm:text-4xl ${
          tone === "dark" ? "text-white" : ""
        }`}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            tone === "dark" ? "text-white/70" : "text-stone"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export { SectionHeading };
