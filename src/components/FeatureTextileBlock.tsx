import clsx from "clsx";

type FeatureTextileBlockProps = {
  title: string;
  description: string;
  note?: string;
  icon?: string;
  iconAlt?: string;
};

export default function FeatureTextileBlock({
  title,
  description,
  note,
  icon,
  iconAlt,
}: FeatureTextileBlockProps) {
  return (
    <article
      className={clsx(
        "relative organic-hover",
        "rounded-[20px] border border-[#ded2c2] fabric-card stitch-inner",
        "px-5 py-6",
        "shadow-soft textile-edge stitch-border"
      )}
    >
      <div className="relative space-y-3">
        <div className="flex items-center gap-3">
          {icon ? (
            <div className="h-10 w-10 rounded-[14px] border border-dashed border-[#d8cab8] bg-[#f9f1e6] p-2 shadow-soft">
              <img src={icon} alt={iconAlt ?? ""} className="h-full w-full" />
            </div>
          ) : null}
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#8b7864]">
            {title}
          </p>
        </div>
        <p className="text-sm text-[#5b4c40]">{description}</p>
        {note ? (
          <p className="font-accent text-base text-[#6a5f55]">{note}</p>
        ) : null}
      </div>
    </article>
  );
}
