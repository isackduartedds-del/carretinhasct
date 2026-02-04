import { Shield, Download, Zap, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: <Download className="w-6 h-6" />,
    title: "Download Imediato",
    description: "Apos a confirmacao do pagamento, acesso liberado na hora.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Acesso Vitalicio",
    description: "Pague uma vez e tenha acesso para sempre aos projetos.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Projetos Testados",
    description: "Todos os projetos foram fabricados e testados na pratica.",
  },
  {
    icon: <HeadphonesIcon className="w-6 h-6" />,
    title: "Suporte Incluso",
    description: "Tire suas duvidas diretamente com o desenvolvedor.",
  },
];

export function HomeFeatures() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
