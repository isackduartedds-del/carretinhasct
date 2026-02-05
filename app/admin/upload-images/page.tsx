"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { uploadAllImages, listExistingImages } from "@/app/actions/upload-images";

export default function UploadImagesPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    images?: Record<string, string>;
    errors?: string[];
    message?: string;
  } | null>(null);

  const handleUpload = async () => {
    setLoading(true);
    try {
      const data = await uploadAllImages();
      setResult({
        message: data.success ? "Upload concluido!" : "Erro no upload",
        images: data.images,
        errors: data.errors,
      });
    } catch (error) {
      setResult({ message: "Erro ao fazer upload", errors: [String(error)] });
    }
    setLoading(false);
  };

  const handleCheck = async () => {
    setLoading(true);
    try {
      const data = await listExistingImages();
      setResult({
        message: data.success ? `${data.count} imagens encontradas` : "Erro",
        images: data.images,
      });
    } catch (error) {
      setResult({ message: "Erro ao verificar", errors: [String(error)] });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Upload de Imagens para Vercel Blob</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Button onClick={handleCheck} disabled={loading}>
                {loading ? "Verificando..." : "Verificar Imagens Existentes"}
              </Button>
              <Button onClick={handleUpload} disabled={loading}>
                {loading ? "Fazendo Upload..." : "Fazer Upload de Todas"}
              </Button>
            </div>

            {result && (
              <div className="mt-6">
                <p className="font-medium mb-2">{result.message}</p>
                
                {result.errors && result.errors.length > 0 && (
                  <div className="bg-red-50 p-4 rounded mb-4">
                    <p className="font-medium text-red-800">Erros:</p>
                    <ul className="list-disc list-inside text-red-600 text-sm">
                      {result.errors.map((err, i) => (
                        <li key={i}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.images && Object.keys(result.images).length > 0 && (
                  <div className="bg-muted p-4 rounded">
                    <p className="font-medium mb-2">
                      URLs das Imagens ({Object.keys(result.images).length}):
                    </p>
                    <pre className="text-xs overflow-auto max-h-96 bg-background p-4 rounded">
                      {JSON.stringify(result.images, null, 2)}
                    </pre>
                    
                    <div className="mt-4">
                      <p className="font-medium mb-2">Codigo para lib/image-urls.ts:</p>
                      <pre className="text-xs overflow-auto max-h-96 bg-background p-4 rounded">
{`export const IMAGE_URLS: Record<string, string> = {
${Object.entries(result.images)
  .map(([key, url]) => `  "${key.replace('.jpg', '')}": "${url}",`)
  .join('\n')}
};`}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
