import Link from "next/link";

import TextileButton from "@/components/TextileButton";
import TextileInput from "@/components/TextileInput";

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pb-20 pt-10">
      <div className="rounded-[36px] border border-sand-200 p-10 fabric-panel shadow-thread stitch-border textile-edge">
        <p className="text-xs uppercase tracking-[0.4em] text-ink-500">
          Cuenta
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-ink-900">
          Ingresar
        </h1>
        <p className="mt-4 text-sm text-ink-700">
          Accede a tu historial de pedidos y a envios guardados.
        </p>

        <form className="mt-8 space-y-4">
          <TextileInput type="email" placeholder="Email" />
          <TextileInput type="password" placeholder="Contrasena" />
          <TextileButton className="w-full text-[10px] tracking-[0.32em]">
            Entrar
          </TextileButton>
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.3em] text-ink-500">
          <Link href="/">Olvide mi contrasena</Link>
          <span>/</span>
          <Link href="/">Crear cuenta</Link>
        </div>
      </div>
    </div>
  );
}
