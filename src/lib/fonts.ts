import { Schibsted_Grotesk, Source_Sans_3 } from "next/font/google";

const heading = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted-grotesk",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans-3",
});

/** Dipasang di elemen `<html>` setiap root layout. */
export const fontVariables = `${heading.variable} ${body.variable}`;
