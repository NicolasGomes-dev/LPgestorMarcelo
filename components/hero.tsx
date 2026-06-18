import Image from "next/image"
import { ArrowRight, BadgeCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-gestor.png"
          alt="Gestor comercial do setor de autopeças em um centro de distribuição"
          fill
          priority
          className="object-contain object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-5 py-24 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground backdrop-blur">
            <BadgeCheck className="size-4 text-primary" aria-hidden="true" />
            Gestão comercial · Setor de autopeças
          </span>

          <h1 className="mt-6 font-heading text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Mais giro,
            <br />
            <span className="text-primary">melhor margem.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Sou Marcelo da Mata, gestor comercial especializado em autopeças.
            Ajudo distribuidoras e fabricantes a estruturar a equipe de vendas,
            expandir a carteira e transformar estoque em resultado.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contato"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Agendar conversa
              <ArrowRight className="size-4 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-125" aria-hidden="true"/>
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center rounded-md border border-border bg-card/40 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-card"
            >
              Minha atuação
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
