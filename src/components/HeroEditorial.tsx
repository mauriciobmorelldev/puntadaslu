import Link from "next/link";

import TextileButton from "@/components/TextileButton";
import { formatPrice } from "@/lib/format";
import { products } from "@/lib/products";

export default function HeroEditorial() {
  const startingPrice = formatPrice(
    Math.min(...products.map((product) => product.price))
  );
  const slides = [
    "/images/hero-product.svg",
    "/images/hero-product-bunny.svg",
    "/images/hero-product-yarn.svg",
    "/images/hero-product-bear-2.svg",
    "/images/hero-product-bear-3.svg",
  ];
  const loopSlides = slides.concat(slides);
  const trackWidth = `${loopSlides.length * 100}%`;
  const slideWidth = `${100 / loopSlides.length}%`;

  return (
    <section className="relative overflow-hidden border border-[#ded2c2] bg-[#f7f1e8] px-6 py-10 shadow-soft textile-edge md:px-10 md:py-14">
      <div className="relative z-[1] grid gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#8b7864]">
            Tejidos a mano
          </p>
          <div className="mt-3 thread-divider" aria-hidden="true" />
          <h1 className="mt-4 font-display text-4xl leading-[1.05] text-[#3e352d] md:text-5xl">
            Ajuar tejido para recien nacidos
          </h1>
          <p className="mt-5 text-base text-[#5b4c40]">
            Mantas, gorros y amigurumis listos para regalo. Hecho a mano en
            paleta neutra.
          </p>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#8b7864]">
            Desde {startingPrice}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <TextileButton asChild className="px-6 py-3 text-[13px] tracking-[0.22em]">
              <Link href="/tienda">Comprar ahora</Link>
            </TextileButton>
            <TextileButton
              asChild
              variant="outline"
              className="px-6 py-3 text-[13px] tracking-[0.22em]"
            >
              <Link href="/tienda">Ver coleccion</Link>
            </TextileButton>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 -bottom-4 z-20 rotate-[-2deg]">
            <span className="tag-leather textile-edge">Hecho a mano</span>
          </div>
          <div className="relative z-10 aspect-[4/5] overflow-hidden border border-[#ded2c2] bg-[#efe6da] textile-edge shadow-soft">
            <div
              className="absolute inset-0 hero-carousel-track"
              style={{ width: trackWidth }}
            >
              {loopSlides.map((src, index) => (
                <div
                  className="hero-carousel-slide"
                  key={`${src}-${index}`}
                  style={{ width: slideWidth }}
                >
                  <img
                    src={src}
                    alt="Ajuar tejido con manta y amigurumi"
                    className="h-full w-full object-contain p-10"
                    loading="eager"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
