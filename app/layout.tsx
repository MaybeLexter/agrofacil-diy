import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgroFácil DIY – Ferramentas para Pequenos Produtores",
  description:
    "Aprenda a construir ferramentas e soluções de baixo custo para sua propriedade rural. Tutoriais simples, materiais acessíveis e resultados reais.",
  keywords:
    "agricultura familiar, ferramentas rurais, DIY, baixo custo, irrigação, compostagem, agroecologia",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-cream-100">{children}</body>
    </html>
  );
}
