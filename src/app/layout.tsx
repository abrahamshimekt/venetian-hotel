import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Venetian Hotel | ቬኔሽያን ሆቴል - 4-Star Luxury in Bole, Addis Ababa",
  description: "Experience elegant comfort at Venetian Hotel, a stylish 4-star hotel in Bole, Addis Ababa. Modern amenities, prime location near Bole International Airport, exceptional Ethiopian hospitality.",
  keywords: "Bole hotel, 4-star hotel Addis Ababa, luxury hotel Ethiopia, Venetian Hotel, hotel near airport, business hotel Addis Ababa",
  openGraph: {
    title: "Venetian Hotel | Elegant Comfort in the Heart of Bole",
    description: "4-Star Hotel • Prime Bole Location • Exceptional Guest Experience",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
