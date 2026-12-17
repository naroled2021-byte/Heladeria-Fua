import type { Metadata } from "next";
import { Poppins, Geist_Mono, Baloo_2 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { getThemeSettings } from "@/lib/queries/settings";
import { buildThemeStyleTag } from "@/lib/theme-style";
import { BRAND } from "@/lib/brand";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const baloo = Baloo_2({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: BRAND.name,
  description: "Sistema integral de gestión y autoservicio para heladería",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const theme = await getThemeSettings();

  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${poppins.variable} ${baloo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <style>{buildThemeStyleTag(theme)}</style>
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
