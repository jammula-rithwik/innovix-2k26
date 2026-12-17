import type { Metadata } from "next";
import "./globals.css";

import { BASE_PATH } from "@/lib/asset";

const FONT_ROOT = `${BASE_PATH}/sites/innovix/fonts`;

const fontFaces = `
@font-face{font-family:"Redaction";src:url("${FONT_ROOT}/Redaction-Regular.ttf") format("truetype");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"Redaction";src:url("${FONT_ROOT}/Redaction-Bold.ttf") format("truetype");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"Redaction";src:url("${FONT_ROOT}/Redaction-Italic.ttf") format("truetype");font-weight:400;font-style:italic;font-display:swap}
@font-face{font-family:"Bebas Neue";src:url("${FONT_ROOT}/BebasNeue-Regular.ttf") format("truetype");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"Outfit";src:url("${FONT_ROOT}/google/font6.woff2") format("woff2");font-weight:300 700;font-style:normal;font-display:swap}
@font-face{font-family:"Montserrat";src:url("${FONT_ROOT}/Montserrat-BlackItalic.woff2") format("woff2");font-weight:900;font-style:italic;font-display:swap}
`;

export const metadata: Metadata = {
  title: "INNOVIX 2026 — 2K26",
  description:
    "INNOVIX 2K26, the annual technical fest of the Department of Computer Science & Engineering and the HackerRank Club CSE, GNIT. 29th December 2026.",
  icons: { icon: `${BASE_PATH}/sites/innovix/favicon-innovix.svg` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f4f2ec] text-[#101211]">
        <style dangerouslySetInnerHTML={{ __html: fontFaces }} />
        {children}
        <script src={`${BASE_PATH}/sites/innovix/mesh-bg.js`} defer />
      </body>
    </html>
  );
}
