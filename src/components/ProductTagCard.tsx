import Link from "next/link";
import clsx from "clsx";

import TextileButton from "@/components/TextileButton";

export type ProductTagCardProps = {
  category: string;
  name: string;
  price: string;
  badge?: string;
  image?: string;
  href?: string;
};

export default function ProductTagCard({
  category,
  name,
  price,
  badge,
  image,
  href,
}: ProductTagCardProps) {
  const leatherLabel = "Hecho a mano";
  const paperLabel = badge ?? "Nada se apura";

  return (
    <article
      className={clsx(
        "group relative overflow-hidden organic-hover",
        "border border-[#ded2c2] fabric-card",
        "textile-edge stitch-border stitch-inner",
        "p-3",
        "shadow-thread"
      )}
    >
      <span
        aria-hidden="true"
        className="absolute right-5 top-5 h-3 w-3 rounded-[6px] border border-dashed border-[#cdbca9] bg-[#f6efe7]"
      />

      <div className="absolute right-10 top-6 z-20 rotate-[2deg]">
        <span className="tag-leather textile-edge">{leatherLabel}</span>
      </div>

      <div className="relative rounded-[18px] border border-[#e7dccf] bg-[#efe6da] p-3 textile-edge">
        <span className="inline-flex border border-dashed border-[#d8cab8] bg-[#f8f3ec] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#7f6d5a] textile-edge">
          {paperLabel}
        </span>

        {href ? (
          <Link
            href={href}
            className="mt-4 block aspect-[4/5] overflow-hidden rounded-[16px] bg-[#e9dfd2] textile-edge"
          >
            {image ? (
              <img
                src={image}
                alt={name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <div className="w-[78%] space-y-5 opacity-60">
                  <div className="h-[2px] rounded-full bg-[#bca992]" />
                  <div className="h-[2px] rounded-full bg-[#c7b5a0]" />
                  <div className="h-[2px] rounded-full bg-[#d3c4b3]" />
                </div>
              </div>
            )}
          </Link>
        ) : (
          <div className="mt-4 aspect-[4/5] overflow-hidden rounded-[16px] bg-[#e9dfd2] textile-edge">
            {image ? (
              <img
                src={image}
                alt={name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <div className="w-[78%] space-y-5 opacity-60">
                  <div className="h-[2px] rounded-full bg-[#bca992]" />
                  <div className="h-[2px] rounded-full bg-[#c7b5a0]" />
                  <div className="h-[2px] rounded-full bg-[#d3c4b3]" />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="relative mt-3 rounded-[18px] border border-dashed border-[#dacdbd] bg-[#faf6f0] px-4 py-3 textile-edge">
        <div className="mb-2 text-[10px] uppercase tracking-[0.22em] text-[#8b7864]">
          {category}
        </div>

        <div className="flex items-start justify-between gap-4">
          <h3 className="max-w-[18ch] text-[22px] leading-[1.05] tracking-[-0.02em] text-[#3e352d]">
            {name}
          </h3>
          <div className="shrink-0 pt-1 text-[20px] font-semibold text-[#5b4c40]">
            {price}
          </div>
        </div>

        {href ? (
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#8b7864]">
              Ver detalle
            </span>
            <TextileButton
              asChild
              variant="outline"
              className="px-3 py-1 text-[10px] tracking-[0.24em]"
            >
              <Link href={href}>Comprar</Link>
            </TextileButton>
          </div>
        ) : null}
      </div>
    </article>
  );
}
