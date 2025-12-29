import { Crimson_Text, MedievalSharp } from "next/font/google";
import "./globals.css";

const crimsonText = Crimson_Text({
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-crimson",
  subsets: ["latin"],
});

const medievalSharp = MedievalSharp({
  weight: "400",
  variable: "--font-medieval",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jess Burton — Tech Mage Character Sheet",
  description: "Interactive resume and character sheet for Jess Burton",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${crimsonText.variable} ${medievalSharp.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
