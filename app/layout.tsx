import type { Metadata } from "next"; import "./globals.css"; import { AnnouncementBar } from "@/components/layout/AnnouncementBar"; import { Navbar } from "@/components/layout/Navbar"; import { Footer } from "@/components/layout/Footer"; import { ServiceWorkerRegister } from "@/components/layout/ServiceWorkerRegister"; import { CartProvider } from "@/context/CartContext"; import { WishlistProvider } from "@/context/WishlistContext"; import { CatalogProvider } from "@/context/CatalogContext"; import { ThemeProvider } from "@/context/ThemeContext";
import Script from "next/script";
import { Preloader } from "@/components/layout/Preloader";
export const metadata: Metadata = { title: { default: "Kamea | Beautiful Finds for Everyday Living", template: "%s | Kamea" }, description: "Thoughtfully selected lifestyle pieces, gifts, and handmade-inspired finds for everyday living.", manifest: "/manifest.webmanifest", icons: { icon: "/kamea.logo.png", apple: "/kamea.logo.png" }, appleWebApp: { capable: true, statusBarStyle: "default", title: "Kamea" }, openGraph: { title: "Kamea", description: "Beautiful finds for everyday living.", type: "website", images: [{ url: "/kamea.logo.png", width: 628, height: 419, alt: "Kamea logo" }] }, twitter: { card: "summary_large_image", title: "Kamea", description: "Beautiful finds for everyday living.", images: ["/kamea.logo.png"] } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          src="/theme-init.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        <Preloader />
        <ServiceWorkerRegister />
        <ThemeProvider>
          <CatalogProvider>
            <CartProvider>
              <WishlistProvider>
                <AnnouncementBar />
                <Navbar />
                {children}
                <Footer />
              </WishlistProvider>
            </CartProvider>
          </CatalogProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
