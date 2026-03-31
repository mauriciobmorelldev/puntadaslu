import Link from "next/link";

import TextileButton from "@/components/TextileButton";
import TextileInput from "@/components/TextileInput";
import { TextileSelect, TextileSelectItem } from "@/components/TextileSelect";
import { formatPrice } from "@/lib/format";
import { products } from "@/lib/products";

const summaryItems = [
  { product: products[0], quantity: 1 },
  { product: products[2], quantity: 1 },
];

export default function CheckoutPage() {
  const subtotal = summaryItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-10">
      <h1 className="text-4xl font-semibold text-ink-900">Checkout</h1>
      <p className="mt-4 text-sm text-ink-700">
        Completa tus datos para coordinar la entrega de tu pedido.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-6">
          <div className="rounded-[28px] border border-sand-200 fabric-card p-6 shadow-thread stitch-border textile-edge">
            <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
              Datos de contacto
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <TextileInput type="text" placeholder="Nombre" />
              <TextileInput type="text" placeholder="Apellido" />
              <TextileInput
                type="email"
                placeholder="Email"
                className="md:col-span-2"
              />
              <TextileInput
                type="tel"
                placeholder="Telefono"
                className="md:col-span-2"
              />
            </div>
          </div>

          <div className="rounded-[28px] border border-sand-200 fabric-card p-6 shadow-thread stitch-border textile-edge">
            <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
              Direccion de envio
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <TextileInput
                type="text"
                placeholder="Calle y numero"
                className="md:col-span-2"
              />
              <TextileInput type="text" placeholder="Ciudad" />
              <TextileInput type="text" placeholder="Provincia" />
              <TextileInput type="text" placeholder="Codigo postal" />
              <TextileSelect defaultValue="estandar" placeholder="Metodo de envio">
                <TextileSelectItem value="estandar">Envio estandar</TextileSelectItem>
                <TextileSelectItem value="express">Envio express</TextileSelectItem>
              </TextileSelect>
            </div>
          </div>

          <div className="rounded-[28px] border border-sand-200 fabric-card p-6 shadow-thread stitch-border textile-edge">
            <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
              Pago
            </p>
            <div className="mt-4 grid gap-4">
              <TextileInput type="text" placeholder="Numero de tarjeta" />
              <div className="grid gap-4 md:grid-cols-2">
                <TextileInput type="text" placeholder="MM/AA" />
                <TextileInput type="text" placeholder="CVV" />
              </div>
              <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-ink-500">
                <span className="border border-dashed border-sand-200 px-4 py-2 textile-edge shadow-soft">
                  Stripe
                </span>
                <span className="border border-dashed border-sand-200 px-4 py-2 textile-edge shadow-soft">
                  PayPal
                </span>
                <span className="border border-dashed border-sand-200 px-4 py-2 textile-edge shadow-soft">
                  MercadoPago
                </span>
              </div>
            </div>
          </div>

          <TextileButton className="w-full text-[10px] tracking-[0.32em]">
            Confirmar compra
          </TextileButton>
        </form>

        <aside className="h-fit rounded-[28px] border border-sand-200 fabric-panel p-6 shadow-thread stitch-border textile-edge">
          <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
            Resumen del pedido
          </p>
          <div className="mt-6 space-y-4 text-sm text-ink-700">
            {summaryItems.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-ink-900">
                    {item.product.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
                    x{item.quantity}
                  </p>
                </div>
                <span>{formatPrice(item.product.price)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-sand-200 pt-4 font-semibold text-ink-900">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
          </div>
          <TextileButton asChild variant="ghost" className="mt-6 text-[10px] tracking-[0.32em]">
            <Link href="/carrito">Volver al carrito</Link>
          </TextileButton>
        </aside>
      </div>
    </div>
  );
}
