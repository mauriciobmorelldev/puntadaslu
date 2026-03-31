"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";

import TextileButton from "@/components/TextileButton";
import { formatPrice } from "@/lib/format";
import { products } from "@/lib/products";

const cartItems = [
  { product: products[0], quantity: 1 },
  { product: products[2], quantity: 1 },
];

export default function CartDrawer() {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <TextileButton variant="outline">Carrito</TextileButton>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-[#3e352d]/20" />
        <AnimatePresence>
          <Dialog.Content asChild>
            <motion.aside
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className={clsx(
                "fixed right-6 top-6 z-50 w-[320px] max-w-[90vw]",
                "border border-[#ded2c2] p-5",
                "fabric-panel textile-edge shadow-thread stitch-border"
              )}
            >
              <div className="relative">
                <div className="flex items-start justify-between">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-[#8b7864]">
                    Carrito
                  </p>
                  <Dialog.Close className="text-xs uppercase tracking-[0.2em] text-[#8b7864]">
                    Cerrar
                  </Dialog.Close>
                </div>

                <div className="mt-4 space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="rounded-[16px] border border-dashed border-[#dacdbd] bg-[#faf6f0] p-3"
                    >
                      <p className="text-sm text-[#3e352d]">{item.product.name}</p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#8b7864]">
                        x{item.quantity} · {formatPrice(item.product.price)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-dashed border-[#dacdbd] pt-4 text-sm text-[#5b4c40]">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                </div>

                <TextileButton asChild className="mt-6 w-full">
                  <Link href="/checkout">Ir al pago</Link>
                </TextileButton>
              </div>
            </motion.aside>
          </Dialog.Content>
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
