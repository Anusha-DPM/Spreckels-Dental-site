import type { Metadata } from 'next'
import Script from 'next/script'
import JsonLd from '../components/JsonLd'
import { dentistSchema } from '../lib/dentistSchema'
import { SITE_LANG, SITE_URL } from '../lib/siteSeo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Spreckels Park Dental - Professional Dental Services',
  description: 'Professional dental services and consultations. Experience exceptional dental care with our expert team.',
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  verification: {
    google: 'Wridp05slnEXWXgSos5uepSV0x9zBFYwRFJCoo1sDtU',
  },
  alternates: {
    languages: {
      [SITE_LANG]: './',
      en: './',
      'x-default': './',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang={SITE_LANG}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..900&family=Slabo+27px&family=Lato:wght@100;300;400;700;900&family=Raleway:wght@100..900&family=Montserrat:wght@100..900&family=Oswald:wght@200..700&family=Poppins:wght@100;200;300;400;500;600;700;800;900&family=Roboto:wght@100..900&family=Source+Sans+3:wght@200..900&family=PT+Sans:wght@400;700&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
        <JsonLd data={dentistSchema} />
      </head>
      <body className="font-sans antialiased">
        {children}
        <div id="floatingEstimator" />
        <Script id="cherry-floating-estimator" strategy="afterInteractive">
          {`
            (function (w, d, s, o, f, js, fjs) {
              w[o] = w[o] || function () {
                (w[o].q = w[o].q || []).push(arguments);
              };
              (js = d.createElement(s)), (fjs = d.getElementsByTagName(s)[0]);
              js.id = o;
              js.src = f;
              js.async = 1;
              fjs.parentNode.insertBefore(js, fjs);
            })(window, document, "script", "_hw", "https://files.withcherry.com/widgets/widget.js");
            _hw("init", {
              debug: false,
              variables: {
                slug: "spreckels-park-dental",
                name: "Spreckels Park Dental",
                images: [19],
                customLogo: "",
                defaultPurchaseAmount: 2000,
                customImage: "",
                imageCategory: "pediatric",
                language: "en",
              },
              styles: {
                primaryColor: "#441018",
                secondaryColor: "#44101810",
                fontFamily: "Montserrat",
                headerFontFamily: "Montserrat",
                floatingEstimator: {
                  position: "bottom-right",
                  offset: {
                    x: "20px",
                    y: "20px"
                  },
                  zIndex: 9999,
                  ctaFontFamily: "Montserrat",
                  bodyFontFamily: "Montserrat",
                  ctaColor: "#441018",
                  ctaTextColor: "#FFFFFF"
                }
              }
            }, ["floatingEstimator"]);
          `}
        </Script>
      </body>
    </html>
  )
}
