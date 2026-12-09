import type { Metadata } from "next";
import { Vazirmatn, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { ThemeProvider } from "../components/ThemeProvider";
import { MotionRoot } from "../components/anim/MotionRoot";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "سفیران مهارت | سامانه آموزش ویدیویی",
    template: "%s | سفیران مهارت",
  },
  description:
    "سامانه ارائه و فروش پکیج‌های ویدیویی آموزشی با تدریس اساتید مجرب، پیش‌نمایش رایگان و دسترسی دائمی.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        className={`${vazirmatn.variable} ${jetbrainsMono.variable} font-sans antialiased min-h-screen flex flex-col bg-background text-foreground`}
      >
        <ThemeProvider>
          <NavBar />
          <main className="flex-1">
            <MotionRoot>{children}</MotionRoot>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
