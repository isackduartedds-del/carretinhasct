import { put, list } from "@vercel/blob";
import { NextResponse } from "next/server";

const imageFiles = [
  "como-regularizar-detran.jpg",
  "trailer-food-1-eixo.jpg",
  "trailer-food-2-eixos.jpg",
  "reboque-2-cavalos.jpg",
  "trailer-bau-trucado.jpg",
  "carreta-de-cavalo.jpg",
  "reboque-bobinas-fibra.jpg",
  "carretinha-moto-gas.jpg",
  "reboque-kart-cross.jpg",
  "reboque-dolly.jpg",
  "reboque-jetski.jpg",
  "reboque-3-motos.jpg",
  "reboque-barco.jpg",
  "reboque-rampa-2-eixos.jpg",
  "carretinha-1800x1200.jpg",
  "carretinha-2100x1400.jpg",
  "carretinha-2400x1500.jpg",
  "carretinha-madeira-1800x1200.jpg",
  "carretinha-3600x2000.jpg",
  "reboque-tipo-carretinha.jpg",
  "reboque-tipo-gaiola.jpg",
];

export async function GET() {
  try {
    // Check existing blobs
    const { blobs } = await list({ prefix: "carretinhas/" });
    
    const existingUrls: Record<string, string> = {};
    for (const blob of blobs) {
      const filename = blob.pathname.split("/").pop();
      if (filename) {
        existingUrls[filename] = blob.url;
      }
    }

    return NextResponse.json({
      message: "Existing mockup images in Blob storage",
      count: blobs.length,
      images: existingUrls,
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Failed to list images" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const filename = formData.get("filename") as string;

    if (!file || !filename) {
      return NextResponse.json(
        { error: "File and filename required" },
        { status: 400 }
      );
    }

    const blob = await put(`carretinhas/${filename}`, file, {
      access: "public",
    });

    return NextResponse.json({
      url: blob.url,
      filename,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
