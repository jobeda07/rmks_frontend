import type { Metadata } from "next";
import { Inter, Hind_Siliguri, Source_Code_Pro } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "RMKS — Rupali Manab Kallyan Society | Empowering Communities",
  description:
    "RMKS (Rupali Manab Kallyan Society) is committed to creating opportunities and contributing to social and economic development through financial inclusion, education, healthcare, housing, and legal empowerment.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hindSiliguri.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-heading-text font-body overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
