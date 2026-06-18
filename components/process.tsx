const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Análise de carteira, mix, margem e processo comercial atual para identificar onde está o resultado escondido.",
  },
  {
    number: "02",
    title: "Plano de ação",
    description:
      "Definição de metas, política de preços, estrutura de equipe e prioridades de canal e região.",
  },
  {
    number: "03",
    title: "Execução",
    description:
      "Acompanhamento de campo, treinamento da equipe e rotina de gestão com indicadores semanais.",
  },
  {
    number: "04",
    title: "Resultado",
    description:
      "Crescimento de vendas com margem saudável, giro de estoque e previsibilidade de faturamento.",
  },
]

export function Process() {
  return (
    <section id="metodo" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Método
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold uppercase leading-tight tracking-tight text-balance sm:text-4xl">
            Um processo claro, do diagnóstico ao resultado
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="bg-background p-7">
              <span className="font-heading text-5xl font-extrabold text-primary/25">
                {step.number}
              </span>
              <h3 className="mt-4 font-heading text-xl font-bold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
