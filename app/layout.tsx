import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Surprise for Wanda",
  description: "A birthday surprise made with love for Wanda Ulima Alfreda.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
