import { CheckCircle2 } from "lucide-react"

export function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Descoberta",
      description: "Entendemos seu negócio, objetivos e público-alvo para criar a estratégia perfeita.",
    },
    {
      number: "02",
      title: "Design",
      description: "Criamos protótipos e designs que refletem sua marca e encantam seus usuários.",
    },
    {
      number: "03",
      title: "Desenvolvimento",
      description: "Transformamos o design em código limpo, performático e escalável.",
    },
    {
      number: "04",
      title: "Lançamento",
      description: "Publicamos seu site e garantimos que tudo funcione perfeitamente.",
    },
  ]

  return (
    <section id="processo" className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Nosso <span className="text-accent">processo</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Um fluxo de trabalho transparente e eficiente para garantir o sucesso do seu projeto.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center">
                    <span className="text-accent font-bold">{step.number}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-border -translate-x-1/2" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-card border border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Pronto para começar?</h3>
              <p className="text-muted-foreground">Entre em contato e vamos transformar sua visão em realidade.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contato"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors"
              >
                <CheckCircle2 className="mr-2 h-5 w-5" />
                Iniciar Projeto
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
