import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./visuals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "April Li — Software Developer",
  description:
    "April Li is a Computer Science student at the University of Waterloo and a software developer building reliable products, cloud platforms and practical AI.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Runs before first paint: hides the hero until its intro animation starts,
// and gives up after a moment so content never stays hidden.
const motionScript = `try{var d=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("js-motion");setTimeout(function(){d.classList.remove("js-motion")},3000)}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
