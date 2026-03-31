import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import TextileButton from "@/components/TextileButton";
import {
  TextileTabs,
  TextileTabsContent,
  TextileTabsList,
  TextileTabsTrigger,
} from "@/components/TextileTabs";
import { formatPrice } from "@/lib/format";
import { getProductBySlug, products } from "@/lib/products";

type ProductPageProps = {
  params: { slug: string };
};

const motifByCategory = {
  Ajuar: "/images/motif-yarn.svg",
  Amigurumis: "/images/motif-bear.svg",
  Accesorios: "/images/motif-bunny.svg",
} as const;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return {
      title: "Producto no encontrado",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const motif = motifByCategory[product.category];

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-10">
      <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-ink-500">
        <Link href="/">Inicio</Link>
        <span>/</span>
        <Link href="/tienda">Tienda</Link>
        <span>/</span>
        <span className="text-ink-700">{product.name}</span>
      </div>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-sand-200 fabric-card shadow-thread stitch-border textile-edge">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="knit-overlay absolute inset-0 opacity-40" />
            <div className="absolute right-4 top-4 z-10 pointer-events-none">
              <img
                src={motif}
                alt=""
                aria-hidden="true"
                className="h-12 w-12 rounded-[16px] border border-dashed border-[#d8cab8] bg-[#f9f1e6] shadow-soft"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden rounded-[20px] border border-sand-200 fabric-card stitch-border textile-edge"
              >
                <Image
                  src={product.image}
                  alt={`${product.name} vista ${index + 1}`}
                  fill
                  sizes="(max-width: 1024px) 30vw, 10vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-ink-500">
            {product.category}
          </p>
          <div className="mt-3 thread-divider" aria-hidden="true" />
          <h1 className="mt-3 text-4xl font-semibold text-ink-900">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-ink-900">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 text-sm text-ink-700">{product.description}</p>
          <p className="mt-4 font-accent text-lg text-ink-600">
            Cada detalle esta tejido a mano en nuestro taller.
          </p>
          <div className="mt-4 inline-flex tag-paper textile-edge px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-ink-600">
            Pensado para los primeros dias
          </div>

          <div className="mt-6 grid gap-4 rounded-[24px] border border-sand-200 fabric-card p-5 text-sm text-ink-700 shadow-thread stitch-border textile-edge">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-ink-500">
                Material
              </span>
              <span>{product.material}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-ink-500">
                Medida
              </span>
              <span>{product.size}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-ink-500">
                Cuidado
              </span>
              <span>Lavado suave y secado plano</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.28em] text-ink-500">
            <img
              src="/images/motif-yarn.svg"
              alt=""
              aria-hidden="true"
              className="h-10 w-10 rounded-[14px] border border-dashed border-[#d8cab8] bg-[#f9f1e6] shadow-soft"
            />
            <img
              src={motif}
              alt=""
              aria-hidden="true"
              className="h-10 w-10 rounded-[14px] border border-dashed border-[#d8cab8] bg-[#f9f1e6] shadow-soft"
            />
            <span>Detalles hechos a mano</span>
          </div>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
              Color
            </p>
            <div className="mt-3 flex items-center gap-3">
              <button
                className="h-8 w-8 border border-dashed border-sand-300 bg-sand-200 textile-edge"
                aria-label="Beige claro"
              />
              <button
                className="h-8 w-8 border border-dashed border-sand-300 bg-sand-300 textile-edge"
                aria-label="Arena"
              />
              <button
                className="h-8 w-8 border border-dashed border-sand-300 bg-rose-200 textile-edge"
                aria-label="Rosa pastel"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 border border-dashed border-sand-200 bg-white/80 px-4 py-2 text-sm text-ink-700 textile-edge shadow-soft">
              <button className="text-lg" aria-label="Disminuir cantidad">
                -
              </button>
              <span>1</span>
              <button className="text-lg" aria-label="Aumentar cantidad">
                +
              </button>
            </div>
            <TextileButton className="text-[10px] tracking-[0.32em]">
              Agregar al carrito
            </TextileButton>
            <TextileButton variant="outline" className="text-[10px] tracking-[0.32em]">
              Guardar
            </TextileButton>
          </div>

          <div className="mt-8 rounded-[24px] border border-sand-200 fabric-card p-5 text-sm text-ink-700 stitch-border textile-edge">
            <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
              Envio
            </p>
            <p className="mt-3">
              Entregas en 48/72hs en AMBA. Envio gratuito en compras superiores
              a $80.000.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <TextileTabs defaultValue="detalles">
          <TextileTabsList>
            <TextileTabsTrigger value="detalles">Detalles</TextileTabsTrigger>
            <TextileTabsTrigger value="cuidados">Cuidados</TextileTabsTrigger>
            <TextileTabsTrigger value="envio">Envio</TextileTabsTrigger>
          </TextileTabsList>
          <TextileTabsContent value="detalles">
            <div className="border border-sand-200 fabric-card p-6 shadow-thread stitch-border textile-edge">
              <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
                Detalles del tejido
              </p>
              <ul className="mt-4 space-y-3 text-sm text-ink-700">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-[3px] bg-sage-300" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </TextileTabsContent>
          <TextileTabsContent value="cuidados">
            <div className="border border-sand-200 fabric-card p-6 text-sm text-ink-700 shadow-thread stitch-border textile-edge">
              <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
                Cuidado artesanal
              </p>
              <p className="mt-4">
                Lavar a mano con agua fria, secar en plano y evitar centrifugado. Asi
                la trama conserva su suavidad natural.
              </p>
            </div>
          </TextileTabsContent>
          <TextileTabsContent value="envio">
            <div className="border border-sand-200 fabric-card p-6 text-sm text-ink-700 shadow-thread stitch-border textile-edge">
              <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
                Packaging y envio
              </p>
              <p className="mt-4">
                Cada pieza se entrega en una caja reciclable, con papel de seda y
                tarjeta de cuidado. Ideal para regalos de bebe.
              </p>
            </div>
          </TextileTabsContent>
        </TextileTabs>
      </section>
    </div>
  );
}
