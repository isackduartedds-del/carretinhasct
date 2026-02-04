import { Wrench } from "lucide-react";

export function HomeFooter() {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Logo and Brand */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center mb-4">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Oficina de Projetos</h3>
            <p className="text-primary-foreground/70 text-sm max-w-md">
              Projetos tecnicos profissionais desenvolvidos por Matheus Nunes, 
              serralheiro com experiencia real de oficina.
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-primary-foreground/10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
              <p>2025 Matheus Nunes. Todos os direitos reservados.</p>
              <p>Projetos feitos com dedicacao em oficina real.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
