"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  FileText,
  FolderOpen,
  AlertTriangle,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Truck,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";

interface PdfItem {
  name: string;
  url: string;
}

interface SimpleProject {
  type: "simple";
  title: string;
  pdfUrl: string;
  coverImage: string;
}

interface AdvancedProject {
  type: "advanced";
  title: string;
  pdfs: PdfItem[];
  coverImage: string;
}

type Project = SimpleProject | AdvancedProject;

// Todos os projetos de carretinha
const projects: Project[] = [
  {
    type: "advanced",
    title: "Como Regularizar no DETRAN",
    coverImage: "/images/como-regularizar-detran.jpg",
    pdfs: [
      { name: "DETRAN - Passo a Passo de Regularizacao", url: "https://drive.google.com/file/d/1mnr88Tupb84e7em-3rZZl5wPz-c0--Fe/view" },
      { name: "DETRAN - Documentacao Necessaria", url: "https://drive.google.com/file/d/1LNVAhA1TuB_CXyeJq_UjkzOJ24zKV3NB/view" },
      { name: "DETRAN - Normas e Exigencias", url: "https://drive.google.com/file/d/1WsZxkEZRZl4aVRre7ZH--qE4pJXseDvv/view" },
      { name: "DETRAN - Vistorias e Procedimentos", url: "https://drive.google.com/file/d/1Tstv2AcI-6DCYuHIRCOzP6xsN97xdCjd/view" },
      { name: "DETRAN - Perguntas Frequentes", url: "https://drive.google.com/file/d/1hYV42Zc1U38DAe9xm7-VgxgmKKH8LjpW/view" },
      { name: "DETRAN - Modelos e Orientacoes Finais", url: "https://drive.google.com/file/d/1sgK2x4KlFhgRugvFm0150ZEBWucy4Rxm/view" },
    ],
  },
  {
    type: "advanced",
    title: "Trailer Food 1 Eixo",
    coverImage: "/images/trailer-food-1-eixo.jpg",
    pdfs: [
      { name: "Trailer Food 1 Eixo - Planta Geral", url: "https://drive.google.com/file/d/1eulktSD0VQlL2ZfLzf_g3K4yCjv5hi2B/view" },
      { name: "Trailer Food 1 Eixo - Chassi", url: "https://drive.google.com/file/d/1vkpR12HPWokGgABI3Wxd3Jb8l1NYIxWw/view" },
      { name: "Trailer Food 1 Eixo - Estrutura", url: "https://drive.google.com/file/d/1IDAc82iv3J2FZ2fulYzU3qBXu-uHUAT6/view" },
      { name: "Trailer Food 1 Eixo - Layout Interno", url: "https://drive.google.com/file/d/1bpohR4JArK3OwNuqcyXQSXHlxQWaec-b/view" },
      { name: "Trailer Food 1 Eixo - Eletrica", url: "https://drive.google.com/file/d/1Y3R7T5XsZnA-nS3DpIyXOpY1njj9J5ag/view" },
      { name: "Trailer Food 1 Eixo - Hidraulica", url: "https://drive.google.com/file/d/1yn6pBZ0S5qT_tBNuVGnnc_YIeZHzQk_X/view" },
      { name: "Trailer Food 1 Eixo - Detalhes Construtivos", url: "https://drive.google.com/file/d/1esUrbRYdCdNROm2If5tAxJXwmuDrB7iy/view" },
      { name: "Trailer Food 1 Eixo - Cortes", url: "https://drive.google.com/file/d/1g37n6VLYCQDX9AKCyngaKmu_MrXAVwhc/view" },
      { name: "Trailer Food 1 Eixo - Vistas / Complementos", url: "https://drive.google.com/file/d/1yPs1dN0aHyENr3ea_-R4-o4NF9coRgNr/view" },
    ],
  },
  {
    type: "advanced",
    title: "Projeto Trailer Food 2 Eixos",
    coverImage: "/images/trailer-food-2-eixos.jpg",
    pdfs: [
      { name: "Projeto Trailer Food - Planta Geral", url: "https://drive.google.com/file/d/1s77wRNb_GbT67hv7iI5OMHxVrbfhQUCo/view" },
      { name: "Projeto Trailer Food - Chassi", url: "https://drive.google.com/file/d/1vV-Xpl4b28TfxxjFqB0W6-oRpn3yY72D/view" },
      { name: "Projeto Trailer Food - Estrutura", url: "https://drive.google.com/file/d/1ZQmUCr0tnqgFHu2gmgCXwpv56fqEea24/view" },
      { name: "Projeto Trailer Food - Layout Interno", url: "https://drive.google.com/file/d/1SGSDqJDUEf7DhIu7uvhsOEm1zetofCM4/view" },
      { name: "Projeto Trailer Food - Eletrica", url: "https://drive.google.com/file/d/1EO2U-9f3ZnpGn1V9FmdkufLac6w7MQIK/view" },
      { name: "Projeto Trailer Food - Hidraulica", url: "https://drive.google.com/file/d/172Kzwn6E6pfH8RtSg2MQduCKokRi7-bw/view" },
      { name: "Projeto Trailer Food - Detalhes Construtivos", url: "https://drive.google.com/file/d/1AzwAq_yjDYLuS6mCV3sFSmMg9IDM74qn/view" },
      { name: "Projeto Trailer Food - Cortes", url: "https://drive.google.com/file/d/1cLnxpDaCeOG2FeVQCTSW0hgqZhoW6V25/view" },
      { name: "Projeto Trailer Food - Vistas", url: "https://drive.google.com/file/d/1imbeU-PgXKTaWMvrBUXIE9kdSozqjcJX/view" },
      { name: "Projeto Trailer Food - Lista de Materiais", url: "https://drive.google.com/file/d/1q1Z_ilwXDwcy3WQC9pQ_xmYeoCpSs4oo/view" },
      { name: "Projeto Trailer Food - Memorial Descritivo", url: "https://drive.google.com/file/d/1KgGhERlqwTx96ZhZen0CuTs4lA1bUKTw/view" },
    ],
  },
  {
    type: "advanced",
    title: "Reboque 2 Cavalos",
    coverImage: "/images/reboque-2-cavalos.jpg",
    pdfs: [
      { name: "Reboque 2 Cavalos - Planta Geral", url: "https://drive.google.com/file/d/1VbVK_lAy3hfAn7EawCzM5SBAw8urf3xg/view" },
      { name: "Reboque 2 Cavalos - Chassi", url: "https://drive.google.com/file/d/1IRjJLCNB3mGT22raODW0j0fbH_9sF5ef/view" },
      { name: "Reboque 2 Cavalos - Estrutura", url: "https://drive.google.com/file/d/11xeKeAhhmnvg5HylMOSDW3raVrzUTwSb/view" },
      { name: "Reboque 2 Cavalos - Layout Interno", url: "https://drive.google.com/file/d/1NH4a10G1FUqXdVu-k7l_Xi_876asEQPt/view" },
      { name: "Reboque 2 Cavalos - Eletrica", url: "https://drive.google.com/file/d/1A7mJPy4Hnk7qTwjLT1DhpzjxBXMHajSv/view" },
      { name: "Reboque 2 Cavalos - Hidraulica", url: "https://drive.google.com/file/d/1MvlSyCzydIImEuZJOt3w-14wpUsmEb_n/view" },
      { name: "Reboque 2 Cavalos - Detalhes Construtivos", url: "https://drive.google.com/file/d/11j0WwT5WNjkrZ_jWu9K30bKMWKWUQSIt/view" },
      { name: "Reboque 2 Cavalos - Cortes", url: "https://drive.google.com/file/d/1q4tBF4mBR_KLoH1t5ECpju8dTBhFRjMc/view" },
      { name: "Reboque 2 Cavalos - Vistas", url: "https://drive.google.com/file/d/1mpq4Nk8cgjFjW4imeoqiNVLGaGPgf1Ol/view" },
      { name: "Reboque 2 Cavalos - Lista de Materiais / Memorial", url: "https://drive.google.com/file/d/1oY24IVWaK71CQFPCByLwoWEcGmTsuhBQ/view" },
    ],
  },
  {
    type: "advanced",
    title: "Trailer Bau Trucado",
    coverImage: "/images/trailer-bau-trucado.jpg",
    pdfs: [
      { name: "Trailer Bau Trucado - Planta Geral", url: "https://drive.google.com/file/d/1wADZmlWeIRRWu2v-wO4mRHDX0IktdevM/view" },
      { name: "Trailer Bau Trucado - Chassi", url: "https://drive.google.com/file/d/1GsbFSJz_1rGraZNjUzVvwiMZctDs8t0T/view" },
      { name: "Trailer Bau Trucado - Estrutura", url: "https://drive.google.com/file/d/1_n_gV72j0qlBuvK8J01pIRSuxrBauCIg/view" },
      { name: "Trailer Bau Trucado - Layout Interno", url: "https://drive.google.com/file/d/18wW0Vm22ORJJfIn1gyYrc0jhhl-Npwz3/view" },
      { name: "Trailer Bau Trucado - Eletrica", url: "https://drive.google.com/file/d/1ruhKGl_jLOZX68u-4L33tHZ6jimKA1pA/view" },
      { name: "Trailer Bau Trucado - Hidraulica", url: "https://drive.google.com/file/d/1YCnvdgpbZfhkfErRQRGDiBeuEKZqY1Gp/view" },
      { name: "Trailer Bau Trucado - Detalhes Construtivos", url: "https://drive.google.com/file/d/19Tz8jJ_4fd1S9fGpWGux8LV4qveWxus7/view" },
      { name: "Trailer Bau Trucado - Cortes", url: "https://drive.google.com/file/d/1mUvvPLVwRWDshuyRkbaO9aqey63oVIx3/view" },
      { name: "Trailer Bau Trucado - Vistas", url: "https://drive.google.com/file/d/1clQfWO0mqrceoiVeXw1PLL3DCuSjPKuH/view" },
      { name: "Trailer Bau Trucado - Lista de Materiais", url: "https://drive.google.com/file/d/1L8EXy-LAuL3nEAVQ9G3-GGtzPD6H7zFb/view" },
      { name: "Trailer Bau Trucado - Memorial Descritivo", url: "https://drive.google.com/file/d/1ua1knCCuG87C6Tw95Legu8XBHqasgFCS/view" },
    ],
  },
  {
    type: "advanced",
    title: "Carreta de Cavalo",
    coverImage: "/images/carreta-de-cavalo.jpg",
    pdfs: [
      { name: "Carreta de Cavalo - Planta Geral", url: "https://drive.google.com/file/d/1m2hzewjjgp9W8MpEJKMktIf1nEvNCbJn/view" },
      { name: "Carreta de Cavalo - Chassi", url: "https://drive.google.com/file/d/1xPKppvHkUGiZiZ3ePhnzDDaQE7I6RmMk/view" },
      { name: "Carreta de Cavalo - Estrutura", url: "https://drive.google.com/file/d/1U6edEK4H22KXijXbEbd1p2wCxdpWvZzW/view" },
      { name: "Carreta de Cavalo - Layout Interno", url: "https://drive.google.com/file/d/1LqXKyEfpAcNwdLMkdMrO7d1YPiKcgH8H/view" },
      { name: "Carreta de Cavalo - Eletrica", url: "https://drive.google.com/file/d/1naRnH8jeMxk97FVTT6bRNmCMrtWtgZUp/view" },
      { name: "Carreta de Cavalo - Hidraulica", url: "https://drive.google.com/file/d/1QqKubVcJTCTzQQRp9t2a8rIrE3oVdHW6/view" },
      { name: "Carreta de Cavalo - Detalhes Construtivos", url: "https://drive.google.com/file/d/1LORB2N8dU5aO5fkZD2EOO9Fbi6swh5Vt/view" },
      { name: "Carreta de Cavalo - Cortes", url: "https://drive.google.com/file/d/10upycNj36of3Q6fCzgQaX0NHTKaEZ_XN/view" },
      { name: "Carreta de Cavalo - Vistas", url: "https://drive.google.com/file/d/1GA1IHI3d1wGRtKfM-XUsgQYFVW-pEDLo/view" },
      { name: "Carreta de Cavalo - Lista de Materiais / Memorial", url: "https://drive.google.com/file/d/1vi9c7D8xlAB-S671wal-3wVUHcCiPv_s/view" },
    ],
  },
  {
    type: "advanced",
    title: "Projeto Reboque P - Bobinas Fibra Optica (ABNT 11137)",
    coverImage: "/images/reboque-bobinas-fibra.jpg",
    pdfs: [
      { name: "DETRAN - Departamento Estadual de Transito", url: "https://drive.google.com/file/d/13D8f3mf4OwKhqLyRKY2p1bH-EbbM7gN_/view" },
      { name: "FE - 003 - DIMENSIONAMENTO", url: "https://drive.google.com/file/d/1BqEEpl3rYpheNgEAUeXL4imvbGAdNInA/view" },
      { name: "FE - 002 - COMPONENTES", url: "https://drive.google.com/file/d/1AT4WvEhRx6uinh0lrkMaPsDFhCJD-8cr/view" },
      { name: "Guia de Montagem 2021", url: "https://drive.google.com/file/d/1Nrw45ucd5yvoPUc-wNI5ts-aXrN7_QG-/view" },
      { name: "PERGUNTAS E RESPOSTAS", url: "https://drive.google.com/file/d/1QcI7HAtSB73bftPkLsR9JcP6atz_Edvf/view" },
      { name: "RBA 001 - MONTAGEM", url: "https://drive.google.com/file/d/1GRAv9PQ_lgxOc7_3byeWiEtR---zm7ik/view" },
      { name: "RBA 002 - CHASSI PG1", url: "https://drive.google.com/file/d/1i_ohsdmZvS4h_TE3RDgHnOBuZPEFlG66/view" },
      { name: "RBA 003 - CHASSI PG2", url: "https://drive.google.com/file/d/1-jpw0xa7EjZEOtI15_UrVcZHbjFLJ6bs/view" },
      { name: "RBA 004 - CHASSI PG3", url: "https://drive.google.com/file/d/1yPANybvKekP2Ssenijsndulteacieh0e/view" },
    ],
  },
  {
    type: "advanced",
    title: "Projeto Carretinha para Moto - Transporte de Gas",
    coverImage: "/images/carretinha-moto-gas.jpg",
    pdfs: [
      { name: "Documento Tecnico 01", url: "https://drive.google.com/file/d/12mXSMcRniCq7wF8SS25EFHqAoqh0rP_M/view" },
      { name: "Documento Tecnico 02", url: "https://drive.google.com/file/d/1csUvA9_HIeFJLBMsnTwJs5OI8Lw4Axk7/view" },
      { name: "Documento Tecnico 03", url: "https://drive.google.com/file/d/1XFScaQgG2txAxWusoLe94An0rxq39f09/view" },
      { name: "Documento Tecnico 04", url: "https://drive.google.com/file/d/1nTDF-JDY8t9E6JzM4Qj91xyhsFG0EDnh/view" },
      { name: "Documento Tecnico 05", url: "https://drive.google.com/file/d/1dx89cIXxti3kGRB0JFdhGwSHMNakXymK/view" },
      { name: "Documento Tecnico 06", url: "https://drive.google.com/file/d/145stl7jlb9pNPwQV94ueeoKb2p0JMA7F/view" },
      { name: "Documento Tecnico 07", url: "https://drive.google.com/file/d/1mT_bYDPfihBAKT2WowHaNHxW9zTtyenv/view" },
      { name: "Documento Tecnico 08", url: "https://drive.google.com/file/d/1nbynspw0811PLK7bmKqDh3WI_24fUIgG/view" },
      { name: "Documento Tecnico 09", url: "https://drive.google.com/file/d/17bq36o7bdjYT-vNFC1QYsEhjg2fU4Uf2/view" },
      { name: "Documento Tecnico 10", url: "https://drive.google.com/file/d/1dNo9insOUQ_ZodLbqtnxc4OJbY9kjIE_/view" },
    ],
  },
  {
    type: "simple",
    title: "Projeto Reboque Kart Cross Quadriciclo",
    coverImage: "/images/reboque-kart-cross.jpg",
    pdfUrl: "https://drive.google.com/file/d/1Eo1y69KvfNbf_7a1e5M02YzIISczr_ER/view",
  },
  {
    type: "simple",
    title: "Reboque de Dolly",
    coverImage: "/images/reboque-dolly.jpg",
    pdfUrl: "https://drive.google.com/file/d/1aWjcL590Ajx1bVaR83Bn-DjUwR-3KS51/view",
  },
  {
    type: "simple",
    title: "Reboque de Jetski",
    coverImage: "/images/reboque-jetski.jpg",
    pdfUrl: "https://drive.google.com/file/d/1GClQfWqc1bSD1wCrwLDUETum54Bm19KQ/view",
  },
  {
    type: "simple",
    title: "Reboque para 3 Motos",
    coverImage: "/images/reboque-3-motos.jpg",
    pdfUrl: "https://drive.google.com/file/d/1Og2WkhrzDHCcBEtUTv7d3Qw_uUc55S0U/view",
  },
  {
    type: "simple",
    title: "Reboque para Barco",
    coverImage: "/images/reboque-barco.jpg",
    pdfUrl: "https://drive.google.com/file/d/1YSN7y7PMF08djkNo0Zcm3EE8AHZpgolq/view",
  },
  {
    type: "simple",
    title: "Reboque Rampa 2 Eixos",
    coverImage: "/images/reboque-rampa-2-eixos.jpg",
    pdfUrl: "https://drive.google.com/file/d/1vRWf2LzgEe6f6A74cKtgUBGrOUymrc1h/view",
  },
  {
    type: "simple",
    title: "Reboque Carretinha 1800 x 1200",
    coverImage: "/images/carretinha-1800x1200.jpg",
    pdfUrl: "https://drive.google.com/file/d/1ZmSWWuG_flZoEQ-M_78ryJUw3WbC9ON_/view?usp=drive_link",
  },
  {
    type: "simple",
    title: "Reboque Carretinha 2100 x 1400",
    coverImage: "/images/carretinha-2100x1400.jpg",
    pdfUrl: "https://drive.google.com/file/d/1d0JLyx7joBS_sLYZ9i6TyAxyuept4v30/view?usp=drive_link",
  },
  {
    type: "simple",
    title: "Reboque Carretinha 2400 x 1500",
    coverImage: "/images/carretinha-2400x1500.jpg",
    pdfUrl: "https://drive.google.com/file/d/1n1REPkYFvxXCwQwVxfDQazkIBFSpZiT1/view?usp=drive_link",
  },
  {
    type: "simple",
    title: "Reboque Carretinha de Madeira 1800 x 1200",
    coverImage: "/images/carretinha-madeira-1800x1200.jpg",
    pdfUrl: "https://drive.google.com/file/d/1P-DdsfV7nH5Dd-srW3NbHTFFNlSAjHkA/view?usp=drive_link",
  },
  {
    type: "simple",
    title: "Reboque Carretinha 3600 x 2000",
    coverImage: "/images/carretinha-3600x2000.jpg",
    pdfUrl: "https://drive.google.com/file/d/1DLE0rABs6LJ19dmIoOSP6SJlSMQArTOZ/view",
  },
  {
    type: "simple",
    title: "Reboque Tipo Carretinha",
    coverImage: "/images/reboque-tipo-carretinha.jpg",
    pdfUrl: "https://drive.google.com/file/d/1HLB2Cpof541ecTqQDhn1WWc9pYkC8wa4/view",
  },
  {
    type: "simple",
    title: "Reboque Tipo Gaiola",
    coverImage: "/images/reboque-tipo-gaiola.jpg",
    pdfUrl: "https://drive.google.com/file/d/1V3yE1wI1FGbrskc-X2IAY-td6FS0ceCR/view",
  },
];

const PIX_KEY = "63.742.363/0001-12";
const PIX_NAME = "Cecilia de Castro Gouveia";

function ProjectItem({
  project,
  index,
  onOpenDocuments,
}: {
  project: Project;
  index: number;
  onOpenDocuments?: () => void;
}) {
  const isAdvanced = project.type === "advanced";

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Header com numero, titulo e botao */}
      <div className="flex items-center gap-3 p-4">
        <div className="flex-shrink-0 w-10 h-10 bg-[#2563eb] rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">{index + 1}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground text-sm leading-tight">
            {project.title}
          </p>
          {isAdvanced && (
            <p className="text-xs text-muted-foreground mt-0.5">
              {project.pdfs.length} documentos
            </p>
          )}
        </div>
        {isAdvanced ? (
          <Button
            onClick={onOpenDocuments}
            size="sm"
            className="flex-shrink-0 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs px-3"
          >
            <FolderOpen className="w-3.5 h-3.5 mr-1.5" />
            Ver Docs
          </Button>
        ) : (
          <Button
            asChild
            size="sm"
            className="flex-shrink-0 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs px-3"
          >
            <a href={project.pdfUrl} target="_blank" rel="noopener noreferrer">
              <FileText className="w-3.5 h-3.5 mr-1.5" />
              Abrir PDF
            </a>
          </Button>
        )}
      </div>
      
      {/* Imagem de capa */}
      <div className="px-4 pb-4">
        <div className="w-full aspect-[16/9] rounded-lg overflow-hidden bg-muted">
          <img
            src={project.coverImage || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function DocumentsSheet({
  isOpen,
  onClose,
  title,
  pdfs,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  pdfs: PdfItem[];
}) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl p-0">
        <SheetHeader className="p-4 pb-3 border-b sticky top-0 bg-background z-10">
          <SheetTitle className="text-lg font-bold text-foreground text-left">
            {title}
          </SheetTitle>
          <p className="text-sm text-muted-foreground text-left">
            {pdfs.length} documentos disponiveis
          </p>
        </SheetHeader>

        <ScrollArea className="h-[calc(85vh-120px)]">
          <div className="p-4 flex flex-col gap-3">
            {pdfs.map((pdf, index) => (
              <a
                key={pdf.url}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl border border-border hover:bg-secondary/80 active:bg-secondary transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-[#2563eb]/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#2563eb]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm leading-tight">
                    {index + 1}. {pdf.name}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </a>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t sticky bottom-0 bg-background">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full bg-transparent"
          >
            Fechar
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default function CarretinhasPage() {
  const [copied, setCopied] = useState(false);
  const [selectedProject, setSelectedProject] = useState<AdvancedProject | null>(null);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy PIX key");
    }
  };

  return (
    <main className="min-h-screen bg-secondary/30">
      {/* Header */}
      <header className="bg-[#2563eb] text-white py-4 px-4 sticky top-0 z-50">
        <div className="flex items-center justify-center gap-2">
          <Truck className="w-5 h-5" />
          <h1 className="font-semibold text-base">
            Projetos de Carretinhas - Area do Cliente
          </h1>
        </div>
      </header>

      {/* Welcome Section */}
      <section className="bg-[#2563eb] text-white px-4 pb-8 pt-4">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="text-2xl font-bold mb-3 text-balance">
            Bem-vindo a sua area de projetos.
          </h2>
          <p className="text-white/90 text-sm leading-relaxed">
            Acesse os projetos abaixo e comece a construir sua carretinha. Todos
            os documentos tecnicos estao disponiveis para download.
          </p>
        </div>
      </section>

      <div className="max-w-lg mx-auto px-4 -mt-4 pb-8">
        {/* Payment Alert */}
        <Card className="bg-amber-50 border-amber-200 p-4 mb-4 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-800 text-sm">Atencao</p>
              <p className="text-amber-700 text-sm mt-1">
                Faca o pagamento em ate 2h para nao perder o acesso aos projetos
                abaixo.
              </p>
            </div>
          </div>
        </Card>

        {/* PIX Payment Card */}
        <Card className="p-5 mb-6 rounded-xl">
          <div className="text-center">
            <p className="text-sm text-muted-foreground font-medium mb-1">
              CNPJ (Chave PIX):
            </p>
            <p className="text-[#2563eb] text-xl font-bold mb-3">{PIX_KEY}</p>

            <p className="text-sm text-muted-foreground font-medium mb-1">
              Nome do PIX:
            </p>
            <p className="text-foreground font-semibold mb-4">{PIX_NAME}</p>

            <Button
              onClick={handleCopyPix}
              className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-6"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copiar Chave PIX
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Projects List */}
        <div className="flex flex-col gap-3">
          {projects.map((project, index) => (
            <ProjectItem
              key={project.title}
              project={project}
              index={index}
              onOpenDocuments={
                project.type === "advanced"
                  ? () => setSelectedProject(project as AdvancedProject)
                  : undefined
              }
            />
          ))}
        </div>
      </div>

      {/* Documents Sheet Modal */}
      {selectedProject && (
        <DocumentsSheet
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
          pdfs={selectedProject.pdfs}
        />
      )}
    </main>
  );
}
