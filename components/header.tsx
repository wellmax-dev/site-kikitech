import { Button } from "@/components/ui/button"
import { Code2 } from "lucide-react"
import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Code2 className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold">kikitech</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#servicos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Serviços
            </a>
            <a href="#processo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Processo
            </a>
            <a href="/contato" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contato
            </a>
          </nav>

          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
            <a href="https://w.app/1mcsbp" target="_blank" rel="noopener noreferrer">
              Começar Projeto
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
