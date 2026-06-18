import Image from "next/image"
import { TrendingUp, Users, Boxes, ArrowUpRight } from "lucide-react"

const services = [
  {
    icon: TrendingUp,
    title: "Estratégia comercial",
    description:
      "Planejamento de metas, política de preços e plano de expansão de carteira com foco em margem e previsibilidade.",
    image: "/images/negociacao.png",
  },
  {
    icon: Users,
    title: "Gestão de equipe",
    description:
      "Recrutamento, treinamento e gestão de representantes e vendedores, com metas, rotina e indicadores claros.",
    image: "/images/hero-gestor.png",
  },
  {
    icon: Boxes,
    title: "Mix e estoque",
    description:
      "Curva ABC, gestão de mix por linha e giro de estoque para transformar capital parado em faturamento.",
    image: "/images/pecas.png",
  },
]

export function Services() {
  return (
    <section id="servicos" className="scroll-mt-16 border-t border-border bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Atuação
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold uppercase leading-tight tracking-tight text-balance sm:text-4xl">
            Como ajudo o seu negócio de peças a vender mais
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary/50"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <service.icon className="size-5" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="flex items-center justify-between font-heading text-xl font-bold tracking-tight">
                  {service.title}
                  <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
