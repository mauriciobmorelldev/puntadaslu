import HeroEditorial from "@/components/HeroEditorial";
import MotionReveal from "@/components/MotionReveal";
import FeatureTextileBlock from "@/components/FeatureTextileBlock";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import { featuredProducts } from "@/lib/products";

const features = [
  {
    title: "Hecho a mano",
    description:
      "Cada pieza se teje con ritmo lento y dedicacion, cuidando textura y forma.",
    note: "Nada se apura.",
    icon: "/images/icon-needle.svg",
  },
  {
    title: "Materiales nobles",
    description:
      "Algodones organicos, lanas suaves y detalles de madera natural.",
    note: "Contacto seguro.",
    icon: "/images/icon-leaf.svg",
  },
  {
    title: "Regalos listos",
    description:
      "Presentacion minimal, etiquetas de cuidado y packaging delicado.",
    note: "Listo para regalar.",
    icon: "/images/icon-heart.svg",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-10 md:pt-16">
      <MotionReveal>
        <HeroEditorial />
      </MotionReveal>

      <MotionReveal className="mt-16">
        <SectionTitle
          eyebrow="Destacados"
          title="Seleccion curada para regalos inolvidables"
          subtitle="Piezas de crochet en paleta neutra, listas para acompañar los primeros dias."
        />
        <div className="editorial-stack mt-10 columns-1 sm:columns-2 lg:columns-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </MotionReveal>

      <MotionReveal className="mt-16">
        <SectionTitle
          eyebrow="Notas del atelier"
          title="Detalles que hacen la diferencia"
          subtitle="Texturas suaves, costuras cuidadas y un acabado editorial."
        />
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.28em] text-ink-500">
          <span className="tag-paper textile-edge px-4 py-2">Cada pieza se teje con calma</span>
          <span className="tag-paper textile-edge px-4 py-2">Pensado para los primeros dias</span>
        </div>
        <div className="editorial-stack mt-10 columns-1 sm:columns-2 lg:columns-3">
          {features.map((feature) => (
            <FeatureTextileBlock
              key={feature.title}
              title={feature.title}
              description={feature.description}
              note={feature.note}
              icon={feature.icon}
              iconAlt={feature.title}
            />
          ))}
        </div>
      </MotionReveal>
    </div>
  );
}
