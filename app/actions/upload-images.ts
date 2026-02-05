"use server";

import { put, list } from "@vercel/blob";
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

export async function uploadAllImages() {
  const results: Record<string, string> = {};
  const errors: string[] = [];

  try {
    // Check what already exists
    const { blobs } = await list({ prefix: "carretinhas/" });
    const existingFiles = new Map(
      blobs.map((b) => [b.pathname.split("/").pop(), b.url])
    );

    for (const filename of imageFiles) {
      // Skip if already uploaded
      if (existingFiles.has(filename)) {
        results[filename] = existingFiles.get(filename)!;
        continue;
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

    return {
      success: true,
      uploaded: Object.keys(results).length,
      images: results,
      errors: errors.length > 0 ? errors : undefined,
    };
  } catch (error) {
    return {
      success: false,
      error: String(error),
    };
  }
}

export async function listExistingImages() {
  try {
    const { blobs } = await list({ prefix: "carretinhas/" });

    const images: Record<string, string> = {};
    for (const blob of blobs) {
      const filename = blob.pathname.split("/").pop();
      if (filename) {
        images[filename] = blob.url;
      }
    }

    return {
      success: true,
      count: Object.keys(images).length,
      images,
    };
  } catch (error) {
    return {
      success: false,
      error: String(error),
    };
  }
}
