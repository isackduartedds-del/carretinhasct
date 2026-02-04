"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Lock } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  imageUrl?: string;
  isExternal?: boolean;
  isAvailable?: boolean;
  isFeatured?: boolean;
  projectCount?: number;
}

export function CategoryCard({
  title,
  description,
  icon,
  href,
  imageUrl,
  isExternal = false,
  isAvailable = false,
  isFeatured = false,
  projectCount,
}: CategoryCardProps) {
  const CardWrapper = isExternal ? "a" : Link;
  const cardProps = isExternal
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href };

  return (
    <CardWrapper {...cardProps} className="block group">
      <Card
        className={`relative h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
          isFeatured
            ? "border-2 border-primary ring-2 ring-primary/20 shadow-lg"
            : "border border-border hover:border-primary/50"
        }`}
      >
        {isFeatured && (
          <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-1.5 text-sm font-medium flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            Disponivel Agora
          </div>
        )}

        {!isAvailable && !isFeatured && (
          <div className="absolute top-3 right-3 z-10">
            <Badge variant="secondary" className="bg-muted text-muted-foreground flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Em Breve
            </Badge>
          </div>
        )}

        <CardContent className={`p-6 ${isFeatured ? "pt-12" : ""}`}>
          {imageUrl ? (
            <div className="relative w-full h-48 mb-5 rounded-xl overflow-hidden flex items-center justify-center bg-inherit">
              <Image
                src={imageUrl || "/placeholder.svg"}
                alt={title}
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                style={{ backgroundColor: 'inherit' }}
              />
              {!isAvailable && !isFeatured && (
                <div className="absolute inset-0 bg-transparent" />
              )}
            </div>
          ) : (
            <div
              className={`w-20 h-20 mx-auto mb-5 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                isFeatured
                  ? "bg-primary/15 text-primary"
                  : isAvailable
                    ? "bg-accent/10 text-accent"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {icon}
            </div>
          )}

          <h3
            className={`text-xl font-semibold text-center mb-2 ${
              isFeatured ? "text-primary" : "text-foreground"
            }`}
          >
            {title}
          </h3>

          <p className="text-muted-foreground text-center text-sm leading-relaxed mb-4">
            {description}
          </p>

          {projectCount !== undefined && (
            <p className="text-xs text-center text-muted-foreground mb-4">
              {projectCount} projetos disponiveis
            </p>
          )}

          <div
            className={`flex items-center justify-center gap-2 font-bold transition-all rounded-lg py-3 px-6 ${
              isFeatured
                ? "bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 hover:shadow-xl"
                : isAvailable
                ? "bg-accent text-accent-foreground shadow-md hover:bg-accent/90"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {isFeatured ? (
              <>
                ACESSAR PROJETOS
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </>
            ) : isAvailable ? (
              <>
                ACESSAR PROJETOS
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </>
            ) : (
              <>
                Desbloquear Acesso
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </CardWrapper>
  );
}
