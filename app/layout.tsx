import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Países del mundo" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <main>
          <h1>Países del mundo</h1>
          {children}
        </main>
      </body>
    </html>
  );
}
