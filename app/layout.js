import MainLayout from "@/components/mainLayout";
import "./globals.css";
import { Outfit } from 'next/font/google';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata = {
  title: "Muggun Technologies",
  description: "At Muggun Technologies, we deliver cutting-edge software solutions that drive innovation and growth. From intuitive mobile apps to powerful web platforms and enterprise systems, we build reliable, scalable, and secure software tailored to your unique needs.",
  keywords: ["nextjs", "seo", "web development", "your keyword"],
  authors: [{ name: "Muggun Technologies", url: "https://muggun-technologies.vercel.app/" }],
  creator: "Muggun Technologies",
  publisher: "Muggun Technologies",
  openGraph: {
    type: "website",
    url: "https://muggun-technologies.vercel.app/",
    title: "Muggun Technologies",
    description:
      "This is the best website for ... (social sharing description)",
    siteName: "My Website",
    images: [
      {
        url: "https://muggun-technologies.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "My Website Preview",
      },
    ],
    locale: "en_US",
  },

  // Twitter Cards
  twitter: {
    card: "summary_large_image",
    title: "My Website Title",
    description: "This is the best website for ... (Twitter preview text)",
    creator: "@yourtwitter",
    images: ["https://muggun-technologies.vercel.app/twitter-image.jpg"],
  },

  // Icons
  icons: {
    icon: "/faveicon.png",
    shortcut: "/faveicon.png",
    apple: "/faveicon.png",
  },

  // Canonical URL
  alternates: {
    canonical: "https://muggun-technologies.vercel.app",
  },
  // Robots 
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // MetadataBase
  metadataBase: new URL("https://muggun-technologies.vercel.app"),
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <MainLayout>
          {children}
        </MainLayout>
      </body>
    </html>
  );
}
