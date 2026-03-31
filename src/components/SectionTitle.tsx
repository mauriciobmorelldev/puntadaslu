import clsx from "clsx";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionTitleProps) {
  return (
    <div
      className={clsx(
        "space-y-3",
        align === "center" && "text-center"
      )}
    >
      {eyebrow ? (
        <p className="text-[11px] uppercase tracking-[0.32em] text-[#8b7864]">
          {eyebrow}
        </p>
      ) : null}
      <div
        className={clsx(
          "thread-divider",
          align === "center" ? "mx-auto" : ""
        )}
        aria-hidden="true"
      />
      <h2 className="font-display text-3xl text-[#3e352d]">{title}</h2>
      {subtitle ? (
        <p className="text-sm text-[#6a5f55]">{subtitle}</p>
      ) : null}
    </div>
  );
}
