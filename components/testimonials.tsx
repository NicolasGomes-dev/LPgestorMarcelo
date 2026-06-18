import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Em 8 meses reorganizamos a equipe e crescemos 32% nas vendas de reposição, sem abrir mão da margem. O Ricardo entende a operação de verdade.",
    name: "Marcos Antunes",
    role: "Diretor · Distribuidora de Peças",
  },
  {
    quote:
      "A política comercial que ele estruturou acabou com a guerra de descontos entre os vendedores. Hoje temos previsibilidade e estoque girando.",
    name: "Patrícia Lemos",
    role: "Sócia · Auto Peças Regional",
  },
  {
    quote:
      "Profissional raro: junta visão estratégica com chão de loja. Abrimos três novos canais de venda com o plano que ele desenhou.",
    name: "Eduardo Farias",
    role: "Gerente Nacional · Fabricante de Autopeças",
  },
]

export function Testimonials() {
  return (
    <section
      id="resultados"
      className="scroll-mt-16 border-t border-border bg-card py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Resultados
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold uppercase leading-tight tracking-tight text-balance sm:text-4xl">
            O que dizem os parceiros
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-lg border border-border bg-background p-7"
            >
              <Quote className="size-8 text-primary" aria-hidden="true" />
              <blockquote className="mt-5 flex-1 text-base leading-relaxed text-foreground text-pretty">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-5">
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
