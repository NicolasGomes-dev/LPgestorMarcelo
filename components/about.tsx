import Image from "next/image"
import { Check } from "lucide-react"

const highlights = [
  "Estruturação e gestão de equipes de representantes e vendedores internos",
  "Política comercial, tabela de preços e margem por linha de produto",
  "Abertura de novos canais: oficinas, varejo, frotas e e-commerce",
  "Gestão de mix, curva ABC e redução de estoque parado",
]

export function About() {
  return (
    <section id="sobre" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border">
            <Image
              src="/images/warehouse.png"
              alt="Centro de distribuição de autopeças organizado"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden rounded-lg border border-border bg-card p-5 shadow-lg sm:block lg:-right-6">
            <p className="font-heading text-3xl font-extrabold text-primary">98%</p>
            <p className="mt-1 max-w-[10rem] text-xs leading-relaxed text-muted-foreground">
              de nível de serviço médio nas operações que gerencio
            </p>
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Quem sou
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold uppercase leading-tight tracking-tight text-balance sm:text-4xl">
            Vendas que sustentam o crescimento da reposição
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">
            Atuo na ponta comercial do mercado de reposição automotiva há mais de
            uma década, conectando fabricantes, distribuidores e o varejo de
            peças. Conheço a rotina do balcão, a pressão do prazo e a importância
            de ter a peça certa, na hora certa, com a margem correta.
          </p>

          <ul className="mt-8 grid gap-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
