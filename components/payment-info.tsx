'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QrCode, Copy, Check, Smartphone } from "lucide-react";
import { useState } from "react";

export function PaymentInfo() {
  const [copied, setCopied] = useState(false);
  const cnpj = "63.742.363/0001-12";

  const handleCopy = () => {
    navigator.clipboard.writeText(cnpj.replace(/\D/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-lg mx-auto">
          <Card className="border-2 border-primary/20 bg-card shadow-xl">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <QrCode className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl text-card-foreground">
                Pagamento via PIX
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* PIX Key */}
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">
                  CNPJ (Chave PIX):
                </p>
                <div className="flex items-center justify-between gap-2">
                  <code className="text-lg font-mono font-semibold text-foreground">
                    {cnpj}
                  </code>
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded-md hover:bg-background transition-colors"
                    aria-label="Copiar chave PIX"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <Copy className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>

              {/* Recipient Name */}
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">
                  Nome do PIX:
                </p>
                <p className="text-lg font-semibold text-foreground">
                  Cecilia de Castro Gouveia
                </p>
              </div>

              {/* Important Note */}
              <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                <Smartphone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground leading-relaxed">
                  Após o pagamento, envie o comprovante pelo celular para
                  garantir seu acesso vitalício.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
