import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HeatMap Rénovation Wallonie - Opportunités HVAC",
  description: "Carte thermique des opportunités de rénovation énergétique en Wallonie. Identifiez les zones à fort potentiel pour vos activités HVAC et isolation.",
  keywords: ["HVAC", "rénovation énergétique", "Wallonie", "PEB", "isolation", "chauffage"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
