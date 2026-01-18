import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Jorge Castrejon | Full Stack Developer",
    template: "%s | Jorge Castrejon"
  },
  description: "Portafolio profesional de Jorge Castrejon. Ingeniero de Sistemas y Desarrollador Full Stack experto en Spring Boot, Next.js, PostgreSQL y soluciones empresariales escalables.",
  keywords: ["Jorge Castrejon", "Full Stack Developer", "Spring Boot", "Next.js", "React", "Java", "PostgreSQL", "Desarrollador Web", "Ingeniero de Sistemas", "Peru"],
  authors: [{ name: "Jorge Castrejon" }],
  creator: "Jorge Castrejon",
  publisher: "Jorge Castrejon",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Jorge Castrejon | Full Stack Developer",
    description: "Portafolio profesional y proyectos de Jorge Castrejon. Experto en desarrollo web moderno.",
    url: "https://jorgecastrejon.dev", // URL de ejemplo, cambiar por la real si existe
    siteName: "Jorge Castrejon Portfolio",
    images: [
      {
        url: "/images/photo_profile.png",
        width: 800,
        height: 600,
        alt: "Jorge Castrejon - Full Stack Developer",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jorge Castrejon | Full Stack Developer",
    description: "Portafolio profesional. Especialista en Spring Boot y Next.js.",
    images: ["/images/photo_profile.png"],
  },
  icons: {
    icon: '/icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-background text-foreground selection:bg-primary/20 selection:text-primary`}
      >
        {children}
      </body>
    </html>
  );
}
