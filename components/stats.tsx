const stats = [
  { value: "+15", label: "anos no setor automotivo" },
  { value: "+R$ 80mi", label: "em vendas geridas" },
  { value: "120%", label: "média de meta atingida" },
  { value: "+40", label: "equipes comerciais treinadas" },
]

export function Stats() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-5 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="px-2 py-10 text-center sm:py-12">
            <p className="font-heading text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
