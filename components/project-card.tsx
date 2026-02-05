import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Clock } from "lucide-react";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  pdfUrl?: string;
  coverImage?: string;
}

export function ProjectCard({ title, description, pdfUrl, coverImage }: ProjectCardProps) {
  const isAvailable = !!pdfUrl;

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg bg-card w-full">
      {/* Cover Image - full display without cropping */}
      <div className="aspect-[4/3] relative overflow-hidden flex items-center justify-center bg-card">
        {coverImage ? (
          <Image
            src={coverImage || "/placeholder.svg"}
            alt={title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 800px"
            style={{ backgroundColor: 'inherit' }}
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
            <div className="relative flex flex-col items-center justify-center h-full gap-3 p-6">
              <div className="w-20 h-24 bg-card rounded-lg border border-border shadow-sm flex flex-col items-center justify-center p-2">
                <FileText className="w-8 h-8 text-primary mb-1" />
                <div className="w-full space-y-1">
                  <div className="h-1 bg-muted rounded w-full" />
                  <div className="h-1 bg-muted rounded w-3/4" />
                  <div className="h-1 bg-muted rounded w-1/2" />
                </div>
              </div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Projeto PDF
              </span>
            </div>
          </>
        )}
      </div>

      <CardContent className="pt-5">
        <h3 className="font-semibold text-lg text-card-foreground mb-2 text-balance">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </CardContent>

      <CardFooter className="pt-0 pb-5">
        {isAvailable ? (
          <Button asChild className="w-full">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
              <FileText className="w-4 h-4 mr-2" />
              Abrir PDF
            </a>
          </Button>
        ) : (
          <Button variant="secondary" className="w-full" disabled>
            <Clock className="w-4 h-4 mr-2" />
            Projeto em PDF (em breve)
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
