import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;

// Faz o `next dev` enxergar os bindings da Cloudflare (KV, D1, R2...) durante
// o desenvolvimento local. Sem isso, só o `npm run preview` teria acesso a eles.
initOpenNextCloudflareForDev();
