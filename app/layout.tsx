import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { site } from "@/lib/studio";
import { pageMetadata } from "@/lib/seo";
import { ThemeProvider } from "@/components/theme-provider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata(
    "Diseño web en Mallorca | SC WebStudio",
    "Creamos páginas web, tiendas online y aplicaciones para negocios de Mallorca. Diseño a medida, SEO y trato cercano. Cuéntanos tu proyecto.",
    "/",
  ),
  icons: { icon: "/logo/logo-b.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.className} bg-white text-black dark:bg-black dark:text-white transition-colors duration-500`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
