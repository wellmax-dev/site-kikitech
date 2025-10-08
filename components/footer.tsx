import { Code2 } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold">kikitech</span>
            </div>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              Criamos experiências digitais que impulsionam negócios. Desenvolvimento web profissional com foco em
              resultados.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Desenvolvimento Web
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Design UI/UX
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  SEO
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Manutenção
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/contato" className="hover:text-accent transition-colors">
                  Email
                </Link>
              </li>
              <li>
                <a
                  href="https://w.app/1mcsbp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/kikitech_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p>© 2025 kikitech. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
