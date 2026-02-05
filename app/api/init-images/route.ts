import { put, list } from "@vercel/blob";
import { NextResponse } from "next/server";
import { readFileSync, existsSync } from "fs";
import { join } from "path";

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
      message: "Existing images",
      count: Object.keys(existingUrls).length,
      images: existingUrls,
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Failed to list" }, { status: 500 });
  }
}

export async function POST() {
  try {
    const results: Record<string, string> = {};
    const errors: string[] = [];

    // Check what already exists
    const { blobs } = await list({ prefix: "carretinhas/" });
    const existingFiles = new Set(
      blobs.map((b) => b.pathname.split("/").pop())
    );

    for (const filename of imageFiles) {
      // Skip if already uploaded
      if (existingFiles.has(filename)) {
        const existing = blobs.find((b) => b.pathname.endsWith(filename));
        if (existing) {
          results[filename] = existing.url;
          continue;
        }
      }

      try {
        const imagePath = join(process.cwd(), "public", "images", filename);

        if (!existsSync(imagePath)) {
          errors.push(`File not found: ${filename}`);
          continue;
        }

        const fileBuffer = readFileSync(imagePath);
        const blob = new Blob([fileBuffer], { type: "image/jpeg" });

        const result = await put(`carretinhas/${filename}`, blob, {
          access: "public",
        });

        results[filename] = result.url;
      } catch (err) {
        errors.push(`Failed to upload ${filename}: ${err}`);
      }
    }

    return NextResponse.json({
      message: "Upload complete",
      uploaded: Object.keys(results).length,
      images: results,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
