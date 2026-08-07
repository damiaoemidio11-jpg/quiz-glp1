import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AVISO_LEGAL } from "@/lib/config";

// Poppins não é fonte variável, então os pesos precisam ser declarados um a um.
// O next/font baixa e hospeda junto com o site: zero requisição ao Google no
// navegador da visitante — mais rápido e sem entregar o IP dela para terceiros.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Análise da Dívida Metabólica | Protocolo Sem Volta",
  description:
    "Descubra em 2 minutos quanto do seu resultado com a canetinha está emprestado — e o que fazer antes que o seu corpo cobre de volta.",
};

export const viewport: Viewport = {
  themeColor: "#fbf6f1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-fundo text-tinta">
        <div className="flex flex-1 flex-col">{children}</div>

        <footer className="mx-auto w-full max-w-lg px-5 pb-8 pt-10">
          <p className="text-center text-[11px] leading-relaxed text-tinta-suave">
            {AVISO_LEGAL}
          </p>
        </footer>
      </body>
    </html>
  );
}
