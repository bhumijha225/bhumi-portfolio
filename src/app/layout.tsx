import type { Metadata } from "next";
import { Poppins, Instrument_Serif, Caveat } from "next/font/google";
import DesktopLayout from "./components/DesktopLayout";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-cursive",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Bhumi Jha",
  description: "Developer, designer, and builder crafting apps, interfaces, and developer tools.",
  keywords: ["Bhumi", "Web Developer", "App Developer", "UI/UX Designer", "Flutter", "React", "Next.js", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${instrumentSerif.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative select-none">
        {/* Glitter Grain Overlay */}
        <div className="glitter-grain" />
        {/* Scanlines Effect */}
        <div className="scanlines" />
        {/* CRT Screen Glow Vignette */}
        <div className="crt-mesh" />

        {/* Children Render */}
        <div className="relative z-10 flex flex-col flex-1">
          <DesktopLayout>{children}</DesktopLayout>
        </div>
      </body>
    </html>
  );
}
