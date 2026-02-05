"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileText, ArrowLeft } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface PdfItem {
  name: string;
  url: string;
}

interface AdvancedProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  pdfs: PdfItem[];
}

export function AdvancedProjectModal({ isOpen, onClose, title, pdfs }: AdvancedProjectModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <DialogTitle className="text-xl font-bold text-foreground text-balance">
            {title}
          </DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="max-h-[60vh]">
          <div className="p-6 pt-4 flex flex-col gap-4">
            {pdfs.map((pdf, index) => (
              <div
                key={pdf.url}
                className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg border border-border hover:bg-secondary/80 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm md:text-base truncate">
                    {index + 1}. {pdf.name}
                  </p>
                </div>
                <Button asChild size="sm" className="flex-shrink-0">
                  <a href={pdf.url} target="_blank" rel="noopener noreferrer">
                    Abrir PDF
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
        
        <div className="p-6 pt-4 border-t">
          <Button variant="outline" onClick={onClose} className="w-full bg-transparent">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar aos Projetos de Carretinha
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
