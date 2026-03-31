import Link from "next/link";

import TextileButton from "@/components/TextileButton";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 pb-20 pt-20 text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-ink-500">
        404
      </p>
      <h1 className="mt-4 text-4xl font-semibold text-ink-900">
        Esta pagina no existe
      </h1>
      <p className="mt-4 text-sm text-ink-700">
        Podemos ayudarte a encontrar un tejido especial en la tienda.
      </p>
      <TextileButton asChild className="mt-8 text-[10px] tracking-[0.32em]">
        <Link href="/tienda">Volver a la tienda</Link>
      </TextileButton>
    </div>
  );
}
