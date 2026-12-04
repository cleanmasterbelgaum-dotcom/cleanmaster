import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import TrackingListener from "@/components/TrackingListener";
import QuoteModal from "@/components/QuoteModal";
import { business, siteUrl } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const title = "Professional Cleaning Services in Belgaum | Clean Master";
const description =
  "Looking for professional cleaning services in Belgaum? Get deep cleaning, home cleaning, sofa cleaning, carpet cleaning, office cleaning and water tank cleaning services from Clean Master.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Clean Master" },
  description,
  applicationName: business.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: business.name,
    title,
    description,
    images: [{ url: "/images/staff-cleaning.jpeg", width: 768, height: 1024, alt: "Clean Master Facility Services team member cleaning an office wall in Belagavi" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/staff-cleaning.jpeg"] },
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#0b2545",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <head>
        {GTM_ID ? (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        ) : null}
      </head>
      <body className="font-sans">
        {GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <TrackingListener />
        <QuoteModal />
      </body>
    </html>
  );
}
