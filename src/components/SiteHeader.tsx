import Link from "next/link";

import CartDrawer from "@/components/CartDrawer";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Tienda", href: "/tienda" },
  { label: "Ajuar", href: "/tienda" },
  { label: "Amigurumis", href: "/tienda" },
];

export default function SiteHeader() {
  return (
    <header className="bg-[#f9f5f0]">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
        <div>
          <Link href="/" className="font-display text-2xl text-[#3e352d]">
            Puntadas Lu
          </Link>
          <p className="font-accent text-base text-[#6a5f55]">
            estudio textil artesanal
          </p>
        </div>

        <nav className="flex flex-wrap gap-5 text-[11px] uppercase tracking-[0.28em] text-[#8b7864]">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <CartDrawer />
      </div>
      <div className="mx-auto w-full max-w-6xl px-6 pb-5">
        <div className="thread-divider" aria-hidden="true" />
      </div>
    </header>
  );
}
