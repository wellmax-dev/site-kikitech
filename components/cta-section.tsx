import { Button } from "@/components/ui/button"
import { Mail, MessageSquare } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section id="contato" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Vamos criar algo <span className="text-accent">incrível</span> juntos
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
            Estamos prontos para transformar suas ideias em realidade. Entre em contato e descubra como podemos ajudar
            seu negócio a crescer.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8" asChild>
              <Link href="/contato">
                <Mail className="mr-2 h-5 w-5" />
                Enviar Email
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 bg-transparent" asChild>
              <a href="https://w.app/1mcsbp" target="_blank" rel="noopener noreferrer">
                <MessageSquare className="mr-2 h-5 w-5" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
