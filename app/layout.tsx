import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./visuals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "April Li — Software Developer",
  description:
    "April Li is a Computer Science student at the University of Waterloo and a software developer building reliable products, cloud platforms and practical AI.",
};

export const viewport: Viewport = {
  themeColor: "#f2f0eb",
};

// Runs before first paint: always start at the top (browsers otherwise
// restore the old scroll position or jump to a #section), show the preloader and hide
// the hero until the intro animation takes over. Gives up after a moment so
// content never stays hidden if scripts fail.
const motionScript = `try{if("scrollRestoration" in history)history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",location.pathname+location.search);scrollTo(0,0);var d=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("js-motion");setTimeout(function(){d.classList.remove("js-motion")},4000)}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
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
