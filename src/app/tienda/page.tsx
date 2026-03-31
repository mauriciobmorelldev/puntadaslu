import ProductCard from "@/components/ProductCard";
import TextileButton from "@/components/TextileButton";
import TextileInput from "@/components/TextileInput";
import { TextileSelect, TextileSelectItem } from "@/components/TextileSelect";
import { categories, products } from "@/lib/products";

export default function TiendaPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-10">
      <section className="relative overflow-hidden border border-[#ded2c2] bg-[#f7f1e8] px-6 py-10 shadow-soft textile-edge md:px-10 md:py-14">
        <p className="text-xs uppercase tracking-[0.4em] text-ink-500">
          Tienda
        </p>
        <div className="mt-3 thread-divider" aria-hidden="true" />
        <h1 className="mt-3 text-4xl font-semibold text-ink-900">
          Catalogo artesanal
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-ink-700">
          Explora ajuares, amigurumis y accesorios en paleta neutra. Cada pieza
          esta tejida a mano con materiales naturales y terminaciones suaves.
        </p>
        <p className="mt-4 font-accent text-lg text-ink-600">
          Elegi tu pieza favorita como si estuvieras en el taller.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <img
            src="/images/motif-yarn.svg"
            alt=""
            aria-hidden="true"
            className="h-12 w-12 rounded-[16px] border border-dashed border-[#d8cab8] bg-[#f9f1e6] shadow-soft"
          />
          <img
            src="/images/motif-bunny.svg"
            alt=""
            aria-hidden="true"
            className="h-12 w-12 rounded-[16px] border border-dashed border-[#d8cab8] bg-[#f9f1e6] shadow-soft"
          />
          <img
            src="/images/motif-bear.svg"
            alt=""
            aria-hidden="true"
            className="h-12 w-12 rounded-[16px] border border-dashed border-[#d8cab8] bg-[#f9f1e6] shadow-soft"
          />
          <p className="text-xs uppercase tracking-[0.28em] text-ink-500">
            Paleta suave, formas amigurumi
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            <TextileButton className="text-[10px] tracking-[0.32em]">
              Todo
            </TextileButton>
            {categories.map((category) => (
              <TextileButton
                key={category}
                variant="outline"
                className="text-[10px] tracking-[0.32em]"
              >
                {category}
              </TextileButton>
            ))}
          </div>
          <div className="ml-auto flex w-full items-center gap-3 md:w-auto">
            <TextileInput
              type="search"
              placeholder="Buscar producto"
              aria-label="Buscar producto"
              className="md:w-64"
            />
            <TextileSelect
              defaultValue="nuevo"
              placeholder="Ordenar por"
              className="w-full md:w-44"
            >
              <TextileSelectItem value="nuevo">Mas nuevos</TextileSelectItem>
              <TextileSelectItem value="precio-asc">Precio menor</TextileSelectItem>
              <TextileSelectItem value="precio-desc">Precio mayor</TextileSelectItem>
            </TextileSelect>
          </div>
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.28em] text-ink-500">
          Cada pieza se teje con calma
        </p>
      </section>

      <section className="editorial-stack mt-10 columns-1 sm:columns-2 lg:columns-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  );
}
