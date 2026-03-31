import Link from "next/link";

import TextileButton from "@/components/TextileButton";

const orders = [
  {
    id: "PL-2024-018",
    date: "12 Mar 2024",
    total: "$48.900",
    status: "En camino",
  },
  {
    id: "PL-2024-011",
    date: "02 Feb 2024",
    total: "$29.500",
    status: "Entregado",
  },
];

export default function PerfilPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 pb-20 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-ink-500">
            Mi perfil
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-ink-900">
            Hola, Florencia
          </h1>
        </div>
        <TextileButton
          asChild
          variant="outline"
          className="text-[10px] tracking-[0.32em]"
        >
          <Link href="/">Cerrar sesion</Link>
        </TextileButton>
      </div>

      <section className="mt-10 rounded-[32px] border border-sand-200 p-8 fabric-panel shadow-thread stitch-border textile-edge">
        <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
          Historial de pedidos
        </p>
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-sand-200 fabric-card px-5 py-4 text-sm text-ink-700 stitch-border textile-edge"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
                  Pedido {order.id}
                </p>
                <p className="mt-2 text-sm text-ink-700">{order.date}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
                  Total
                </p>
                <p className="mt-2 text-sm text-ink-700">{order.total}</p>
              </div>
              <div className="border border-dashed border-sand-200 px-4 py-2 text-xs uppercase tracking-[0.3em] text-ink-700 textile-edge shadow-soft">
                {order.status}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
