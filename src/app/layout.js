import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/NavBar/NavBar";
import Footer from "@/components/Footer/Footer";
import PageContainer from "@/components/PageContainer/PageContainer";
import { NextIntlClientProvider } from "next-intl";
import { AuthProvider } from "@/providers/AuthProvider";
import AppwritePing from "@/components/AppwritePing/AppwritePing";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jucilene's Webpage",
  description:
    "Webpage created by Jucilene using Next.js 13 and React to display personal projects and translations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <NextIntlClientProvider>
          <AuthProvider>
            <AppwritePing />
            <Navbar />
            <div className="layout">
              <PageContainer>{children}</PageContainer>
            </div>
            <Footer />
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
