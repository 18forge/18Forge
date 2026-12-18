import { Bodoni_Moda, Schibsted_Grotesk } from "next/font/google";

// Brand typefaces. This is the only place fonts are chosen; the
// stylesheet reads them as --font-display and --font-sans.
// A Didone for headings, as the fashion and jewellery houses use, and a
// sturdy newspaper grotesk for reading.
export const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
});

export const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const fontVars = `${display.variable} ${sans.variable}`;
