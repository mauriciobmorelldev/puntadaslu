import Link from "next/link";

import TextileInput from "@/components/TextileInput";
import TextileButton from "@/components/TextileButton";

export default function SiteFooter() {
  return (
    <footer className="mt-20 bg-[#f9f5f0]">
      <div className="mx-auto w-full max-w-6xl px-6 pt-10">
        <div className="thread-divider" aria-hidden="true" />
      </div>
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <p className="font-display text-2xl text-[#3e352d]">Puntadas Lu</p>
          <p className="mt-3 text-sm text-[#5b4c40]">
            Tejidos a mano con materiales nobles, inspirados en la calma y la
            calidez de los primeros dias.
          </p>
          <p className="mt-4 font-accent text-lg text-[#6a5f55]">
            Gracias por apoyar lo hecho a mano.
          </p>
        </div>

        <div className="space-y-3 text-[11px] uppercase tracking-[0.24em] text-[#8b7864]">
          <Link href="/">Preguntas frecuentes</Link>
          <Link href="/">Envios y cambios</Link>
          <Link href="/">Politicas</Link>
          <p className="normal-case text-sm tracking-normal text-[#5b4c40]">
            contacto@puntadaslu.com
          </p>
        </div>

        <div className="rounded-[18px] border border-[#ded2c2] bg-[#faf6f0] p-5 textile-edge stitch-border fabric-card shadow-soft">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#8b7864]">
            Newsletter
          </p>
          <p className="mt-3 text-sm text-[#5b4c40]">
            Recibi lanzamientos y cuidado textil para piezas delicadas.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <TextileInput
              type="email"
              placeholder="tu mail"
              aria-label="Email"
              className="flex-1"
            />
            <TextileButton>OK</TextileButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
