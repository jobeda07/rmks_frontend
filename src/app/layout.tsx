import type { Metadata } from "next";
import { Inter, Manrope, Noto_Sans_Bengali, Source_Code_Pro } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "RMKS — Rupali Manab Kalyan Society | Empowering Communities",
  description:
    "RMKS (Rupali Manab Kalyan Society) is committed to creating opportunities and contributing to social and economic development through financial inclusion, education, healthcare, housing, and legal empowerment.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${notoSansBengali.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-heading-text font-body overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
