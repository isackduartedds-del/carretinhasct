"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, Wrench, ArrowLeft } from "lucide-react";

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projetos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,var(--primary)_25%,var(--primary)_50%,transparent_50%,transparent_75%,var(--primary)_75%)] bg-[length:60px_60px]" />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para Categorias
            </Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Wrench className="w-4 h-4" />
            <span>Serralheiro Profissional</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            Catálogo Profissional de Projetos de Carretinhas
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
            Projetos técnicos em PDF prontos para fabricação, desenvolvidos por
            serralheiro profissional.
          </p>

          {/* CTA Button */}
          <Button
            size="lg"
            onClick={scrollToProjects}
            className="text-lg px-8 py-6 h-auto"
          >
            <FileText className="w-5 h-5 mr-2" />
            Ver Projetos de Carretinhas
          </Button>

          {/* PDF Mockup Illustrations */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-xl mx-auto">
            {[1, 2, 3].map((i) => (
              null
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
