import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  images: {
    /**
     * O otimizador de imagem do Next não roda no `workerd` da Cloudflare: lá,
     * otimização de imagem só existe via Cloudflare Images, que é um produto
     * pago à parte. Em vez de contratar isso para duas fotos, entregamos os
     * arquivos já otimizados em WebP, no tamanho em que aparecem na tela.
     *
     * Consequência prática: toda imagem em /public precisa entrar pronta —
     * WebP, largura máxima de 800px. O Next não vai redimensionar por nós.
     */
    unoptimized: true,
  },
};

export default nextConfig;

// Faz o `next dev` enxergar os bindings da Cloudflare (KV, D1, R2...) durante
// o desenvolvimento local. Sem isso, só o `npm run preview` teria acesso a eles.
initOpenNextCloudflareForDev();
