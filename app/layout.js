import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata = {
  title: "Dinesh Singh | Investment & Insurance Distributor",
  description:
    "Official personal portfolio for Dinesh Singh, AMFI Registered Mutual Fund Distributor, GROW WEALTH.",
  keywords: [
    "Dinesh Singh",
    "GROW WEALTH",
    "AMFI Registered Mutual Fund Distributor",
    "mutual funds",
    "insurance distributor",
    "ARN-84809",
  ],
  openGraph: {
    title: "Dinesh Singh | GROW WEALTH",
    description:
      "Learn about Dinesh Singh's investment and insurance distribution services, products, and contact information.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
