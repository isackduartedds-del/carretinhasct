// Mapeamento de imagens para URLs do Vercel Blob
// Estas URLs sao permanentes apos o upload para o Blob

export const IMAGE_URLS: Record<string, string> = {
  "como-regularizar-detran": "/images/como-regularizar-detran.jpg",
  "trailer-food-1-eixo": "/images/trailer-food-1-eixo.jpg",
  "trailer-food-2-eixos": "/images/trailer-food-2-eixos.jpg",
  "reboque-2-cavalos": "/images/reboque-2-cavalos.jpg",
  "trailer-bau-trucado": "/images/trailer-bau-trucado.jpg",
  "carreta-de-cavalo": "/images/carreta-de-cavalo.jpg",
  "reboque-bobinas-fibra": "/images/reboque-bobinas-fibra.jpg",
  "carretinha-moto-gas": "/images/carretinha-moto-gas.jpg",
  "reboque-kart-cross": "/images/reboque-kart-cross.jpg",
  "reboque-dolly": "/images/reboque-dolly.jpg",
  "reboque-jetski": "/images/reboque-jetski.jpg",
  "reboque-3-motos": "/images/reboque-3-motos.jpg",
  "reboque-barco": "/images/reboque-barco.jpg",
  "reboque-rampa-2-eixos": "/images/reboque-rampa-2-eixos.jpg",
  "carretinha-1800x1200": "/images/carretinha-1800x1200.jpg",
  "carretinha-2100x1400": "/images/carretinha-2100x1400.jpg",
  "carretinha-2400x1500": "/images/carretinha-2400x1500.jpg",
  "carretinha-madeira-1800x1200": "/images/carretinha-madeira-1800x1200.jpg",
  "carretinha-3600x2000": "/images/carretinha-3600x2000.jpg",
  "reboque-tipo-carretinha": "/images/reboque-tipo-carretinha.jpg",
  "reboque-tipo-gaiola": "/images/reboque-tipo-gaiola.jpg",
};

export function getImageUrl(key: string): string {
  return IMAGE_URLS[key] || "/placeholder.svg";
}
