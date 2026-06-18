import { Settings2 } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Settings2 className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-heading text-base font-extrabold uppercase tracking-tight">
              Marcelo da Mata
            </p>
            <p className="text-xs text-muted-foreground">
              Gestão comercial · Autopeças
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="#sobre" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Sobre
          </a>
          <a href="#servicos" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Atuação
          </a>
          <a href="#metodo" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Método
          </a>
          <a href="#contato" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Contato
          </a>
        </nav>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Marcelo Da Mata. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
