// CRITICAL: Import storage initialization FIRST before anything else
import '@/lib/supabase/storage-init';

import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import ClientLayout from './client-layout'
import CookieBanner, { SamtyckeHuvud } from '@/components/samtycke/CookieBanner'
import { KampanjHuvud } from '@/components/kampanj/Kampanj'

// Typsnitten ligger i repot (src/assets/fonts, OFL-licenserna bredvid) i
// stället för att hämtas från Google vid bygget (beslut-banners-2026-10-12,
// avsnitt 3). Filerna är exakt de latin-subset som Google Fonts levererade
// till bygget förut, så glyferna är desamma. Bygget behöver inget nät för
// typsnitt.
//
// Familjenamnen måste vara desamma som förut: Inter och Schibsted Grotesk.
// SVG:er skriver dem i fontFamily (RumSymboler), och reservsnitten i
// globals.css heter "Inter Fallback" och "Schibsted Grotesk Fallback".
// next/font/local (Turbopack) döper familjen efter konstanten, därför heter
// den Inter. Schibsted Grotesk har ett mellanslag och kan inte vara ett
// variabelnamn; där sätter declarations namnet på @font-face, och samma namn
// står först i fallback-listan (se nedan).
//
// display: 'swap' ritar text direkt med reservsnittet i stället för att hålla
// den osynlig, och reservsnittets metrik matchar Inter. Utan den matchningen
// är reservsnittet bredare, text radbryter annorlunda och block byter höjd när
// Inter tonar in. Det var grundorsaken bakom flera av de layoutskiften vi
// jagat sida för sida, bland annat hero-chipsen på cv-mallar (0,050) och
// rubrikerna i skapa-cv steg 7. Reservsnitten står med exakt de mått Google
// Fonts-laddaren räknade fram förut (globals.css, RESERVTYPSNITTEN), i
// stället för att next/font/local räknar nya ur filen: då ser även första
// bilden före intoningen ut precis som förut.
const Inter = localFont({
  src: '../assets/fonts/InterVariable.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['Inter Fallback'],
})

// Schibsted Grotesk bär rubrikerna på prissidan och i köpvägen
// (docs/designsystem.md avsnitt 12). Den exponeras bara som variabel, så
// ingen text byter familj av sig själv: bara klassen font-display tar den,
// och utan variabeln faller den tillbaka på Inter. Variabelsnittet täcker
// 400 till 900; vi använder 600, 700 och 800.
//
// Variabeln får konstantens namn först (en familj som inte finns och hoppas
// över), sedan Schibsted Grotesk och dess reservsnitt.
const schibsted = localFont({
  src: '../assets/fonts/SchibstedGrotesk-Variable.woff2',
  weight: '400 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-display',
  adjustFontFallback: false,
  declarations: [{ prop: 'font-family', value: "'Schibsted Grotesk'" }],
  fallback: ['Schibsted Grotesk', 'Schibsted Grotesk Fallback'],
})

const GTM_ID = 'GTM-5KLW66PJ';

// Export metadata for Open Graph / Twitter Cards
export const metadata: Metadata = {
  metadataBase: new URL('https://www.jobbcoach.ai'),
  title: 'Jobbcoach.ai - CV, personligt brev, jobbmatchning & rekryteringstester',
  description: 'Skapa ATS-anpassade CV:n och personliga brev, få jobbmatchning och träna på rekryteringstester. Ett effektivt verktyg för arbetssökande i Sverige.',
  openGraph: {
    type: 'website',
    locale: 'sv_SE',
    // Ingen url här: den ärvdes som og:url = startsidan på sidor utan eget
    // openGraph (/kontakt med flera). En sida som vill ha og:url sätter den
    // i sitt eget openGraph (teknisk SEO 2026-12-28, punkt 4).
    siteName: 'Jobbcoach.ai',
    title: 'Jobbcoach.ai - CV, personligt brev, jobbmatchning & rekryteringstester',
    description: 'Skapa ATS-anpassade CV:n och personliga brev, få jobbmatchning och träna på rekryteringstester. Ett effektivt verktyg för arbetssökande i Sverige.',
    images: [
      {
        url: 'https://www.jobbcoach.ai/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Skapa ATS-anpassade CV:n, personliga brev och träna på rekryteringstester med Jobbcoach.ai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jobbcoach.ai - CV, personligt brev, jobbmatchning & rekryteringstester',
    description: 'Skapa ATS-anpassade CV:n och personliga brev, få jobbmatchning och träna på rekryteringstester. Ett effektivt verktyg för arbetssökande i Sverige.',
    images: ['https://www.jobbcoach.ai/opengraph-image'],
  },
  other: {
    /* appleWebApp.capable nedan ger numera bara den moderna
       mobile-web-app-capable. Safari på iOS 16 och äldre läser fortfarande
       den prefixade, och utan den öppnas appen med adressfält kvar. Båda
       kostar ingenting, så båda står här. */
    'apple-mobile-web-app-capable': 'yes',
  },

  /* Jobbcoach på hemskärmen (docs/plan-pwa.md, avsnitt 6).

     manifest pekar på src/app/manifest.ts. appleWebApp är iOS motsvarighet:
     Safari läser inte manifestet, utan de här taggarna. statusBarStyle
     default låter statusraden ta appens theme_color, alltså benvitt, i
     stället för att bli en svart list över en benvit sida.

     Ikonlänkarna skrivs inte här. Next genererar dem redan ur filnamnen i
     src/app (icon.png, apple-icon.png), och två uppsättningar link-taggar
     för samma sak är precis det som gör att en telefon plockar fel bild.
     apple-icon.png är därför utbytt mot den renderade 180-ikonen i stället
     för att få en egen tagg vid sidan av. */
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Jobbcoach',
    statusBarStyle: 'default',
  },
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  /* Samma benvita ton som marken och som manifestens theme_color, så att
     systemets fält runt appen matchar sidan i stället för att blinka vitt. */
  themeColor: '#EDE8DF',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" className={`h-full ${schibsted.variable}`} suppressHydrationWarning>
      <head>
        {/* Temat (Rummen, spec 2.1). Körs före första målningen så att
            ingen vy blinkar i fel läge: 'ljust' och 'morkt' sätter
            data-theme, 'system' eller inget val tar bort attributet och
            följer prefers-color-scheme. Tokens för mörkt läge finns bara i
            inloggat ([data-rum]), så publika sidor påverkas inte. Nyckeln
            och värdena delas med src/lib/tema.ts (menyn och Inställningar). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('tema'),d=document.documentElement;if(t==='ljust')d.dataset.theme='light';else if(t==='morkt')d.dataset.theme='dark';else delete d.dataset.theme}catch(e){}`,
          }}
        />

        {/* Har besökaren redan svarat på cookies döljs samtycket här, före
            första målningen (CookieBanner.tsx). */}
        <SamtyckeHuvud />

        {/* Kampanjerna (lib/kampanj): väljer variant på de cachade publika
            sidorna före första målningen. Ingenting efter sista kampanjen. */}
        <KampanjHuvud />

        {/* Ensure dataLayer exists synchronously before GTM */}
        <script dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];`
        }} />

        {/* === GTM DEFAULT CONSENT STATE START === */}
        <Script
          id="gtm-consent-default"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'wait_for_update': 500
              });
            `,
          }}
        />
        {/* === GTM DEFAULT CONSENT STATE SLUT === */}

        {/* === GTM HEAD SNIPPET START === */}
        <Script
          id="google-tag-manager-head"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
        {/* === GTM HEAD SNIPPET SLUT === */}

        {/* Suppress GTM timing errors */}
        <Script
          id="gtm-error-handler"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('error', function(e) {
                if (e.message && (
                    e.message.includes('isInitialized') ||
                    e.message.includes('e.sent') ||
                    e.message.includes('multiVariateTestingCS')
                )) {
                  console.warn('[GTM] Timing issue suppressed');
                  e.preventDefault();
                  return true;
                }
              }, true);
            `,
          }}
        />
      </head>
      {/* bg-white och text-gray-900 gäller publika sidor (Tråden). I inloggat
          tar globals.css över med golvet och ink-1 via :root:has([data-rum]),
          så publika sidor inte ändras av Rummen (beslut 1). */}
      <body className={`${Inter.className} bg-white text-gray-900 flex flex-col min-h-full`}>
        <ClientLayout>
          {children}
        </ClientLayout>
        {/* Samtycket: server-HTML i första bilden och ett inline-skript,
            ingen klientkomponent. */}
        <CookieBanner />
      </body>
    </html>
  )
}
