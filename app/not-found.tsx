import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Página no encontrada | SC WebStudio",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};
export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 bg-black text-white px-6 text-center">
      <p className="text-sm tracking-widest">SC WEBSTUDIO · 404</p>
      <h1 className="text-4xl sm:text-6xl">Esta página no está aquí.</h1>
      <p className="text-neutral-300">
        Puedes volver al inicio para encontrar lo que necesitas.
      </p>
      <Link
        className="border border-neutral-500 p-4 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400"
        href="/"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
