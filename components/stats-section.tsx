export function StatsSection() {
  const stats = [
    {
      value: "50+",
      label: "Projetos entregues",
      description: "Sites e aplicações desenvolvidos",
    },
    {
      value: "98%",
      label: "Satisfação",
      description: "Clientes satisfeitos",
    },
    {
      value: "3x",
      label: "Mais conversões",
      description: "Média de aumento",
    },
    {
      value: "24/7",
      label: "Suporte",
      description: "Disponibilidade",
    },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-border/40">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-sm font-semibold text-foreground mb-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
