import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "./composants/Navbar";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Couleur de la barre d'état mobile : le thème sombre par défaut ; la navbar la met à jour au changement de thème
export const viewport = {
  themeColor: "#0f172a",
  colorScheme: "dark light",
};

export const metadata = {
  title: "Portfolio | Junior Fotio Tchoffo",
  description:
    "Développeur Web & Mobile. Découvrez mes compétences, mes projets et contactez-moi pour collaborer.",
  metadataBase: new URL("https://fotio-tchoffojunior-portfolio.vercel.app"),
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/imgs/photo-moi/monLogo.png",
  },
  openGraph: {
    title: "Portfolio | Junior Fotio Tchoffo",
    description:
      "Développeur Web & Mobile. Découvrez mes compétences, mes projets et contactez-moi pour collaborer.",
    url: "https://fotio-tchoffojunior-portfolio.vercel.app",
    siteName: "Portfolio | Junior Fotio Tchoffo",
    images: [
      { url: "/imgs/photo-projets/heroQuizz.png", width: 1200, height: 630, alt: "Aperçu Portfolio" },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Junior Fotio Tchoffo",
    description:
      "Développeur Web & Mobile. Découvrez mes compétences, mes projets et contactez-moi pour collaborer.",
    images: ["/imgs/photo-projets/heroQuizz.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${plexSans.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
