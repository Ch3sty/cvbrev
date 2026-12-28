/**
 * Startsidan, publikt omgång 3 (skissen start). Sektionerna bor i
 * src/components/publikt/start/Startsidan.tsx, som sätter sidans färg med
 * <Sida farg="tran">.
 *
 * h1 och description är oförändrade (SEO-spärren). Title kortad till högst
 * 60 tecken med samma budskap (teknisk SEO 2026-12-28, punkt 10). Antalet konton
 * visas i hjältens talrad (ägarens beslut 9).
 */
import AuthRedirect from '@/components/landing/AuthRedirect';
import Startsidan from '@/components/publikt/start/Startsidan';
import { antalKonton } from '@/lib/publikt/antal';
import type { Metadata } from 'next';

/**
 * Canonical och egen title (59 tecken, rotens var 71). Description och
 * delningskortens text ärvs från rot-layouten (SEO-granskningen 2026-10-12,
 * punkt 6). og:url står här, eftersom roten inte längre sätter den
 * (teknisk SEO 2026-12-28, punkt 4); openGraph ersätter rotens helt, så
 * alla fält står med.
 */
const START_TITLE = 'Jobbcoach.ai: CV, personligt brev, jobbmatchning och tester';
const DELNING_TITLE = 'Jobbcoach.ai - CV, personligt brev, jobbmatchning & rekryteringstester';
const DELNING_TEXT =
  'Skapa ATS-anpassade CV:n och personliga brev, få jobbmatchning och träna på rekryteringstester. Ett effektivt verktyg för arbetssökande i Sverige.';

export const metadata: Metadata = {
  title: START_TITLE,
  alternates: { canonical: 'https://www.jobbcoach.ai/' },
  openGraph: {
    type: 'website',
    locale: 'sv_SE',
    url: 'https://www.jobbcoach.ai',
    siteName: 'Jobbcoach.ai',
    title: DELNING_TITLE,
    description: DELNING_TEXT,
    images: [
      {
        url: 'https://www.jobbcoach.ai/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Skapa ATS-anpassade CV:n, personliga brev och träna på rekryteringstester med Jobbcoach.ai',
      },
    ],
  },
};

export const revalidate = 86400;

export default async function HomePage() {
  const konton = await antalKonton();
  return (
    <>
      <AuthRedirect />
      <Startsidan konton={konton} />
    </>
  );
}
