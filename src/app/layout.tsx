import type { Metadata } from "next";
import { Roboto, Noto_Serif_Bengali, Source_Code_Pro } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-noto-serif-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RMKS — Rupali Manab Kallyan Society | Empowering Communities",
  description:
    "RMKS (Rupali Manab Kallyan Society) is committed to creating opportunities and contributing to social and economic development through financial inclusion, education, healthcare, housing, and legal empowerment.",
  icons: {
    icon: [
      { url: "/images/icon/favicon.png", type: "image/png" },
    ],
    shortcut: "/images/icon/favicon.png",
    apple: "/images/icon/favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${roboto.variable} ${notoSerifBengali.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-heading-text font-body overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
