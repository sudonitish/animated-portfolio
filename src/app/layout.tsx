import type { Metadata } from "next";
// import { Inter } from "next/font/google"; 
import "@/styles/globals.css";
import { metaDetails, viewPortDetails } from "@/data/config/meta-data";
import Meta from "@/components/layout/Meta";
import { ThemeProvider } from "@/context/ThemeContext";
import Footer from "@/components/features/Footer";

const inter = { className: 'font-sans' };

export const metadata: Metadata = {
  ...metaDetails,
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};
export const viewport = viewPortDetails;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Meta />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
