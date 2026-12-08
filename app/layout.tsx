// import type { Viewport } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import Header from "./componets/Header";
// import Footer from "./componets/Footer";
// import meta from "./componets/helper/metadata";
// import Nav from "./componets/Nav";
// import { Analytics } from "@vercel/analytics/react"

// const inter = Inter({ subsets: ["latin"] });
// export const metadata = meta("Sim", "Blog tentang dunia programming")

// export const viewport: Viewport = {
//   width: 'device-width',
//   initialScale: 1,
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className={`${inter.className} w-full lg:w-256.25`}>
//         <Nav />
//         <main className="mt-10 max-w-screen flex flex-wrap items-center justify-between mx-auto">
//         {children}
//         </main>
//         <Footer />
//         <Analytics />
//         </body>
//     </html>
//   );
// }

import type { Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "./componets/Footer";
import meta from "./componets/helper/metadata";
import Nav from "./componets/Nav";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });
export const metadata = meta("Sim", "Blog tentang dunia programming");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} flex min-h-screen w-full flex-col bg-white text-gray-900 dark:bg-black dark:text-white`}>
        <Nav />
        <main className="mx-auto w-full max-w-256.25 flex-1 px-4 pt-20">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}