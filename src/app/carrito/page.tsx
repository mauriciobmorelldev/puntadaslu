import Image from "next/image";
import Link from "next/link";

import TextileButton from "@/components/TextileButton";
import { formatPrice } from "@/lib/format";
import { products } from "@/lib/products";

const cartItems = [
  { product: products[0], quantity: 1 },
  { product: products[2], quantity: 1 },
];

export default function CarritoPage() {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-10">
      <h1 className="text-4xl font-semibold text-ink-900">Tu carrito</h1>
      <p className="mt-4 text-sm text-ink-700">
        Revisa tus piezas seleccionadas antes de finalizar la compra.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.product.id}
              className="flex flex-wrap items-center gap-6 border-sand-200 fabric-card p-5 shadow-thread stitch-border textile-edge"
            >
              <div className="relative h-32 w-28 overflow-hidden rounded-[20px] border border-sand-200 fabric-card stitch-border textile-edge">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
                  {item.product.category}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-ink-900">
                  {item.product.name}
                </h2>
                <p className="mt-2 text-sm text-ink-700">
                  {item.product.material}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 border border-dashed border-sand-200 bg-white px-4 py-2 text-sm text-ink-700 textile-edge shadow-soft">
                  <button aria-label="Disminuir cantidad">-</button>
                  <span>{item.quantity}</span>
                  <button aria-label="Aumentar cantidad">+</button>
                </div>
                <p className="text-sm font-semibold text-ink-900">
                  {formatPrice(item.product.price)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-[28px] border border-sand-200 fabric-panel p-6 shadow-thread stitch-border textile-edge">
          <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
            Resumen
          </p>
          <div className="mt-6 space-y-3 text-sm text-ink-700">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Envio</span>
              <span>{formatPrice(0)}</span>
            </div>
            <div className="flex items-center justify-between font-semibold text-ink-900">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
          </div>
          <TextileButton
            asChild
            className="mt-6 w-full text-[10px] tracking-[0.32em]"
          >
            <Link href="/checkout">Ir al pago</Link>
          </TextileButton>
          <p className="mt-4 text-xs text-ink-500">
            Envios gratis en compras superiores a $80.000.
          </p>
        </aside>
      </div>
    </div>
  );
}
