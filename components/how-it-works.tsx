import {
  CreditCard,
  MessageCircle,
  Key,
  FileText,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    icon: CreditCard,
    title: "Realiza o pagamento",
    description: "Faça o PIX com os dados informados",
  },
  {
    icon: MessageCircle,
    title: "Envia o comprovante pelo celular",
    description: "Envie o comprovante via WhatsApp",
  },
  {
    icon: Key,
    title: "Recebe acesso ao catálogo",
    description: "Liberação em até 24 horas",
  },
  {
    icon: FileText,
    title: "Os projetos ficam disponíveis em PDF",
    description: "Baixe e imprima quando quiser",
  },
  {
    icon: ShieldCheck,
    title: "Acesso vitalício garantido",
    description: "Acesso permanente aos projetos",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Como Funciona
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Processo simples e rápido para acessar todos os projetos
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                {/* Connector Line (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-border" />
                )}

                <div className="flex flex-col items-center text-center relative z-10">
                  {/* Step Number & Icon */}
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4 shadow-lg">
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>

                  {/* Step Number Badge */}
                  <span className="absolute -top-1 -right-1 md:right-auto md:left-10 w-6 h-6 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {index + 1}
                  </span>

                  {/* Content */}
                  <h3 className="font-semibold text-foreground mb-1 text-sm leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
