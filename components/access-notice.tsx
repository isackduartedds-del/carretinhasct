import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

export function AccessNotice() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <Alert className="border-warning bg-warning/10 border-2">
          <AlertTriangle className="h-5 w-5 text-warning-foreground" />
          <AlertTitle className="text-lg font-bold text-warning-foreground">
            Aviso Importante
          </AlertTitle>
          <AlertDescription className="text-warning-foreground/90 mt-3 space-y-2 text-base leading-relaxed">
            <p>
              O acesso ao material é vitalício para quem realizou o pagamento
              corretamente.
            </p>
            <p>
              Caso o comprovante de pagamento não seja enviado pelo celular, o
              acesso será removido.
            </p>
            <p>
              Se o pagamento foi feito e o comprovante enviado, pode ficar
              tranquilo: o acesso é vitalício.
            </p>
          </AlertDescription>
        </Alert>
      </div>
    </section>
  );
}
