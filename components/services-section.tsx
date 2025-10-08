import { Card } from "@/components/ui/card"
import { Code2, Palette, Rocket, Smartphone, Search, Zap } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Code2,
      title: "Desenvolvimento Web",
      description: "Sites e aplicações web modernas com as melhores tecnologias do mercado.",
    },
    {
      icon: Palette,
      title: "Design UI/UX",
      description: "Interfaces intuitivas e atraentes que encantam seus usuários.",
    },
    {
      icon: Smartphone,
      title: "Responsivo",
      description: "Experiência perfeita em todos os dispositivos e tamanhos de tela.",
    },
    {
      icon: Search,
      title: "SEO Otimizado",
      description: "Sites otimizados para mecanismos de busca e melhor visibilidade.",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Carregamento ultra-rápido e experiência fluida para seus visitantes.",
    },
    {
      icon: Rocket,
      title: "Escalabilidade",
      description: "Arquitetura preparada para crescer junto com seu negócio.",
    },
  ]

  return (
    <section id="servicos" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Serviços que <span className="text-accent">transformam</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Oferecemos soluções completas para sua presença digital, do design à implementação.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-accent/50 transition-all duration-300 group"
              >
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
