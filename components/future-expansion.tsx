import { Card, CardContent } from "@/components/ui/card";
import { Rocket, Lock, ExternalLink, Star } from "lucide-react";

export function FutureExpansion() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Rocket className="w-4 h-4" />
              <span>Em Expansão</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Novos Projetos em Breve
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              O catálogo está em constante crescimento com novas categorias
              sendo adicionadas regularmente.
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Star className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-2">
                      Foco Atual: Carretinhas
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      No momento, o catálogo está focado em projetos de
                      carretinhas de diversos tipos e tamanhos.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-2">
                      Novas Categorias
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Novos tipos de projetos poderão ser desbloqueados
                      futuramente, como portões, grades, estruturas metálicas e
                      mais.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* External Checkout Note */}
          <div className="mt-8 p-4 bg-muted rounded-lg flex items-center gap-3 text-sm text-muted-foreground">
            <ExternalLink className="w-5 h-5 flex-shrink-0" />
            <p>
              O desbloqueio de novas categorias será feito através de um
              checkout externo, quando disponível.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
