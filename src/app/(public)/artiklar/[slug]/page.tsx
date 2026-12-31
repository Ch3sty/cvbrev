// Server Component - No 'use client' directive
import { notFound } from 'next/navigation';
import { getAllPostsMeta, getPostBySlug, Post, FaqItemData, HowToData, PostMeta } from '@/lib/blog';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Metadata, ResolvingMetadata } from 'next';
import { format } from 'date-fns';
import { valjLasVidare } from '@/lib/artiklar/lasVidare';
import { sv } from 'date-fns/locale';
import Link from 'next/link';
import React from 'react';
import { extractHeadingsFromContent, filterH2Headings } from '@/lib/extractHeadings';

// Importera MDX-komponenter
import CustomImage from '@/components/mdx/Image';
// Klientkomponenterna som bara några artiklar använder (räknarna och
// brevexemplen) kommer via mdx-klient.tsx, som laddar dem med next/dynamic.
// Som statiska importer följde deras JavaScript med på varje artikel, också
// de som aldrig ritar dem: 29 kB komprimerat på en artikel om logiska tester.
// De serverrenderas som förut.
import {
  UppsagningstidRaknare,
  LoneforhandlingsKalkylator,
  PersonligtBrevExample,
  PersonligtBrevExampleLarare,
  PersonligtBrevExampleBarnskotare,
  PersonligtBrevExampleLakare,
  PersonligtBrevExampleSommarjobb,
  PersonligtBrevExampleSjukskoterska,
  PersonligtBrevExamplePersonligAssistent,
  PersonligtBrevExampleAdministrator,
  PersonligtBrevExampleSaljare,
  PersonligtBrevExampleForskollarare,
  PersonligtBrevExampleButikssaljare,
  PersonligtBrevExampleEngelska,
  PersonligtBrevExampleLagerarbetare,
  PersonligtBrevExampleVardOmsorg,
  PersonligtBrevExampleEkonomiassistent,
  PersonligtBrevExampleReceptionist,
  PersonligtBrevExampleUtanErfarenhet,
  PersonligtBrevExampleIngenjor,
  PersonligtBrevExampleIT,
  PersonligtBrevExampleKurator,
  PersonligtBrevExampleStadare,
  PersonligtBrevExampleHandlaggare,
  PersonligtBrevExampleUtbildning,
  Intervjuprov,
  Personlighetsprov,
} from '@/components/artiklar/mdx-klient';
import type { IntervjuprovProps } from '@/components/artiklar/intervjuprov/Intervjuprov';
import type { PersonlighetsprovProps } from '@/components/artiklar/personlighetsprov/Personlighetsprov';
import { FargkortArtikel, FargerOversikt, FargKarta, type FargkortArtikelProps } from '@/components/artiklar/FargerArtikel';
import FAQContainer from '@/components/mdx/FAQContainer';
import FAQItem from '@/components/mdx/FAQItem';

import LayoutFormatExample from '@/components/mdx/LayoutFormatExample';
import CoverLetterHeaderExample from '@/components/mdx/CoverLetterHeaderExample';
import CVExample from '@/components/mdx/CVExample';

// Artikelramen i linjen (docs/design/analys-artiklar-2026-09-23.html).
// Serverrenderad; enda klientkoden är ArtikelKlient (mätning och
// innehållsförteckningens tråd), mallväljaren och mobilens klistrade knapp.
import ArtikelRam, { datumText, type RelateradArtikel } from '@/components/artiklar/ArtikelRam';
import { GratisKort, InlineKort, JobbKort, ProvKort, SidoJobbKort, SlutKort } from '@/components/artiklar/reklam/ArtikelReklam';
import { JOBB_KORT, JOBB_KORT_SLUGAR, JOBB_SKAL_SLUGAR, TESTKORT_INTERVJU } from '@/components/artiklar/reklam/reklam-copy';
// De tre artiklarna 2026-11 (docs/artiklar-2026-11/seo-slutgranskning.md, H, J och K).
import CvOchBrevPar from '@/components/artiklar/CvOchBrevPar';
import LoggaSoktJobb from '@/components/artiklar/LoggaSoktJobb';
import ManadsbladArtikel from '@/components/artiklar/ManadsbladArtikel';
import TypProvKort, { type ProvKortTyp } from '@/components/artiklar/reklam/TypProvKort';
import ArtikelProv from '@/components/artiklar/prov/ArtikelProv';
import { SALD_PLAN as PREMIUM_PLAN, prisPeriod as premiumPris } from '@/lib/plans/plans';
import { MedKampanjPris } from '@/components/kampanj/Kampanj';
import Signatur from '@/components/publikt/innehall/Signatur';
import Granskning, { kallradLankar } from '@/components/publikt/innehall/Granskning';
import ArtikelFilm from '@/components/artiklar/ArtikelFilm';
import remarkTabellram from '@/lib/artiklar/remarkTabellram';
import ProvUtfall from '@/components/artiklar/ProvUtfall';
// Sök ditt yrke i artikeln om säkra yrken och AI (serien AI och jobben, 2027-01).
import AiExponeringTabell from '@/components/artiklar/AiExponeringTabell';
// Matris- och serieuppgifterna i testartiklarna, testernas figurritare (2026-11-09).
import { MatrisUppgift, MatrisFacit } from '@/components/artiklar/MatrisUppgift';
// Talserier, spatial förmåga och ordförråd som lösta uppgifter (SEO-planen 2026-11-10).
import { SpatialUppgift, SpatialFacit, OrdUppgift, VikningExempel, TarningsUppgift, TarningsFacit, TarningExempel, TarningVand } from '@/components/artiklar/Steg2Uppgift';
import { KLUSTER_ETIKETT, arPersonlighetsArtikel, artikelProvTyp, harPersonlighetsprov, hjalteKnapp, PERSONLIGHET_ANKARE, provHjalte } from '@/components/publikt/innehall/artikel-kluster';
// Omtaget av testklustret (plan v3, 3.1 och 3.2): mallen styrs av frontmatter mall.
import { arOmtagsMall, OMTAG_PROV_ANKARE, omtagHjalte } from '@/lib/artiklar/omtagMall';
import { rubrikBarn, idUrText } from '@/lib/artiklar/rubrikId';
import { VisaLosning, FaktaTabell, FaktaRad, Fordelning } from '@/components/artiklar/omtag/OmtagKomponenter';
import { Ovning, UttagenOvning, type OvningProps } from '@/components/artiklar/omtag/Ovning';
import NumeriskOvning from '@/components/artiklar/omtag/NumeriskOvning'
import KroppOvning from '@/components/artiklar/omtag/KroppOvning'
import Ovningar from '@/components/artiklar/ovningar/Ovningar'
import TypKort from '@/components/artiklar/ovningar/TypKort'
import OvaMer from '@/components/artiklar/ovningar/OvaMer'
import VerbalOvning from '@/components/artiklar/omtag/VerbalOvning'
import OrdOvning from '@/components/artiklar/omtag/OrdOvning'
import { markeraProvOvanfor, OVNING_PROV_ANKARE } from '@/lib/artiklar/ovning';
import MallMiniatyrer from '@/components/cv/MallMiniatyrer';
import { CvMallVisning } from '@/components/artiklar/MallVisningar';
// Brevets mallvisare (byggspecen våg 2, 2026-11-21): serverrenderad, första vyn utan JavaScript.
import { BrevMallVisning } from '@/components/publikt/brevvisare/BrevVisareArtikel';
import PersonligtBrevPreview from '@/components/mdx/PersonligtBrevPreview';
import StickyMobileCTA from '@/components/shared/StickyMobileCTA';
import {
    getCtaVariantForTags,
    inlineVerktygForKluster,
    paketForKluster,
    type CtaCluster,
    type InlineVerktyg,
} from '@/lib/cta/clusters';

// MDX-aliasen behålls så att artiklarna inte ändras: CVTemplateShowcase är
// nu MallMiniatyrer (riktiga mallar ur registret), InteractiveCVShowcase och
// InteractiveLetterShowcase är mallvisningen med serverrenderat dokument.
// BroadConversionBanner binds per artikel i ArticlePage.
const CVTemplateShowcase = MallMiniatyrer;

// Avsändaren är redaktionen (docs/design/redaktionen-2026-12): ingen person,
// schemat och datumen läses ur src/lib/seo/granskare.ts och src/lib/artiklar.
import { REDAKTIONEN } from '@/lib/seo/granskare';
import { artikelSchema } from '@/lib/artiklar/artikelSchema';
import { granskadDatum, rattelser } from '@/lib/artiklar/granskadDatum';
import { delningsbild } from '@/lib/delningsbild';

// Korrekt typdefinition för props med Promise
interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// --- METADATA GENERERING ---
export async function generateMetadata(
    { params }: ArticlePageProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    const post = getPostBySlug(slug);

    if (!post) {
        return { title: 'Artikeln Hittades Inte' };
    }

    const pageTitle = post.frontmatter.title;
    // seoTitle styr <title>-taggen (kort, ≤60 tecken inkl. varumärke). Annars fallback
    // till title + suffix. OpenGraph/Twitter använder den längre, beskrivande titeln.
    const metaTitle = post.frontmatter.seoTitle || `${pageTitle} | jobbcoach.ai`;
    const publishedDate = post.frontmatter.date ? new Date(post.frontmatter.date).toISOString() : undefined;

    const siteBaseUrl = "https://www.jobbcoach.ai";
    const imageUrl = post.frontmatter.image
        ? (post.frontmatter.image.startsWith('http') ? post.frontmatter.image : `${siteBaseUrl}${post.frontmatter.image}`)
        : undefined;
    // Delningsbilden är JPG-systern i 1200 × 630 (src/lib/delningsbild.ts): Facebook
    // och LinkedIn visar inte WebP säkert. JSON-LD och sidans bild behåller WebP-filen.
    const delning = post.frontmatter.image?.endsWith('.webp')
        ? delningsbild(post.frontmatter.image, post.frontmatter.imageAlt)
        : imageUrl ? { url: imageUrl } : undefined;

    return {
        title: metaTitle,
        description: post.frontmatter.description,
        alternates: { canonical: `${siteBaseUrl}/artiklar/${slug}` },
        // Stora bilder i Discover och bildsök (koncept-artikelbilder-2026-11-14, avsnitt 6).
        robots: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
        },
        openGraph: {
            title: pageTitle,
            description: post.frontmatter.description,
            url: `${siteBaseUrl}/artiklar/${slug}`,
            images: delning ? [delning] : undefined,
            type: 'article',
            // Teknisk SEO 2026-12-28, punkt 10: siteName, locale och modifiedTime.
            siteName: 'Jobbcoach.ai',
            locale: 'sv_SE',
            publishedTime: publishedDate,
            modifiedTime: (post.frontmatter.updated ?? post.frontmatter.date) ? new Date(post.frontmatter.updated ?? post.frontmatter.date).toISOString() : undefined,
            authors: [REDAKTIONEN.namn],
            tags: post.frontmatter.tags,
        },
        twitter: {
            card: 'summary_large_image',
            title: pageTitle,
            description: post.frontmatter.description,
            images: delning ? [delning] : undefined,
        },
    };
}

// Artiklarna kommer från MDX i repot och ändras bara när vi deployar. Ett
// dygn som revalidate gör att CDN:et får behålla dem i stället för att slå
// mot origin per besök. Varje artikel väger 650-680 kB, så en missad
// cache-träff kostade både en ISR-läsning och hela sidan i origin-trafik.
export const revalidate = 86400;

// --- STATIC PARAMS GENERERING ---
export async function generateStaticParams() {
    console.log("Generating static params for articles...");
    const posts = await getAllPostsMeta();
    const params = posts.map((post) => ({ slug: post.slug }));
    console.log(`Generated ${params.length} static params.`);
    return params;
}

// --- HJÄLPFUNKTIONER FÖR SCHEMA MARKUP ---
function generateEnhancedArticleSchema(post: Post, slug: string, headings: any[]): React.ReactNode | null {
    const schema = artikelSchema(post, slug, headings);
    if (!schema) {
        console.warn("generateArticleSchema: Saknar nödvändig data (post, titel, datum eller slug).");
        return null;
    }
    return (<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }} key="article-schema" />);
}

function generateFaqSchema(data: FaqItemData[] | undefined): React.ReactNode | null {
    if (!Array.isArray(data) || data.length === 0) { return null; }
    const cleanTextForSchema = (text: string): string => text.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1').replace(/<\/?[^>]+(>|$)/g, "").replace(/\*/g, '').replace(/•\s*/g, '').replace(/\n\s*[*|-]\s*/g, ' ').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
    try {
        const schema = {
            "@context": "https://schema.org", "@type": "FAQPage",
            "mainEntity": data.map(item => {
                if (!item || typeof item.question !== 'string' || typeof item.answer !== 'string') { console.warn("Invalid item found in FAQ data:", item); return null; }
                return { "@type": "Question", "name": item.question.trim(), "acceptedAnswer": { "@type": "Answer", "text": cleanTextForSchema(item.answer) } };
            }).filter(item => item !== null)
        };
        if (schema.mainEntity.length === 0) { console.warn("No valid FAQ entities found after filtering."); return null; }
        return (<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }} key="faq-schema" />);
    } catch (error) { console.error("Error generating FAQ schema:", error); return null; }
}

function generateHowToSchema(data: HowToData | undefined, slug: string): React.ReactNode | null {
    if (!data || typeof data.name !== 'string' || !Array.isArray(data.steps) || data.steps.length === 0) { return null; }
    const canonicalUrl = `https://www.jobbcoach.ai/artiklar/${slug}`;
    const cleanTextForSchema = (text: string): string => text.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1').replace(/<\/?[^>]+(>|$)/g, "").replace(/\*/g, '').replace(/•\s*/g, '').replace(/\n\s*[*|-]\s*/g, ' ').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
    try {
        const steps = data.steps
            .filter(step => step && typeof step.text === 'string' && step.text.trim().length > 0)
            .map((step, i) => {
                const text = cleanTextForSchema(step.text);
                // name faller tillbaka på en kort version av texten om det saknas
                const name = (step.name && step.name.trim()) || (text.length > 60 ? text.slice(0, 57).trimEnd() + '…' : text);
                return { "@type": "HowToStep", "position": i + 1, "name": name, "text": text };
            });
        if (steps.length === 0) { console.warn("No valid HowTo steps found after filtering."); return null; }
        const schema: Record<string, any> = {
            "@context": "https://schema.org", "@type": "HowTo",
            "name": data.name.trim(),
            "step": steps,
        };
        if (data.description && data.description.trim()) { schema.description = cleanTextForSchema(data.description); }
        schema.mainEntityOfPage = { "@type": "WebPage", "@id": canonicalUrl };
        return (<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }} key="howto-schema" />);
    } catch (error) { console.error("Error generating HowTo schema:", error); return null; }
}

// Injicerar klustrets inline-kort i MDX-innehållet (docs/plan-konvertering.md, C4).
// Karriärartiklar utan lön, uppsägning eller jobbyte hoppas över: de har ingen
// produkt att föreslå mitt i texten (analys-artiklar-2026-09-23, klusterregeln).
function injectClusterCta(content: string, verktyg: InlineVerktyg, omtag = false): string {
    // Omtagets mall: inget säljkort före första H2 (plan v3, 3.2). Provet
    // står som <ArtikelProv /> där texten säger.
    if (omtag) {
        return content;
    }

    if (verktyg === 'lankrad') {
        return content;
    }

    // Redan innehåller bannern? Hoppa över injection
    if (content.includes('<BroadConversionBanner') || content.includes('BroadConversionBanner')) {
        return content;
    }

    // Artikeln har ett eget provkort för sin testtyp (TypProvKort med
    // ersatterProvkort) eller ett inbäddat prov som ersätter kortet
    // (<ArtikelProv ... ersatterProvkort />): då ska klustrets matriskort inte
    // läggas till, annars får sidan två prov.
    if (content.includes('ersatterProvkort')) {
        return content;
    }

    // Personlighetsartiklarna bäddar in personlighetsprovet: testklustrets
    // matriskort ("Prova fem uppgifter") ska inte stå ovanför snabbtestet.
    if (harPersonlighetsprov(content)) {
        return content;
    }

    // Artikeln har en egen handling direkt efter snabbsvaret eller i texten:
    // visaren CV och brev i samma mall, eller arket Logga sökt tjänst. Då
    // injiceras inget inline-kort (saas-lead och SEO 2026-11-22, byggordern I).
    if (content.includes('<CvOchBrevPar') || content.includes('<LoggaSoktJobb')) {
        return content;
    }

    // Artikeln har redan provkortet som <TestKort /> i texten: inget andra.
    if (verktyg === 'test' && content.includes('<TestKort')) {
        return content;
    }

    // Dela upp innehållet i stycken
    const paragraphs = content.split('\n\n');

    // Om det finns minst 3 stycken, lägg in bannern efter det andra stycket
    // Om bara 1-2 stycken, lägg in den efter första stycket
    let insertIndex = 1;
    if (paragraphs.length >= 3) {
        insertIndex = 2;
    }

    // Lägg in banner-komponenten
    paragraphs.splice(insertIndex, 0, '\n<BroadConversionBanner />\n');

    return paragraphs.join('\n\n');
}

/**
 * Tar bort den första CustomImage ur texten om den står först och har samma
 * src som frontmatter.image (60 artiklar). Bilden ritas i hjälten med samma
 * src och alt. Annars är texten orörd.
 */
function lyftForstaBild(
    content: string,
    image: string | undefined
): { innehall: string; bild: { src: string; alt: string } | null } {
    if (!image) return { innehall: content, bild: null };
    const m = content.match(/^\s*(<CustomImage\b[^>]*?\/>)/);
    if (!m) return { innehall: content, bild: null };
    const tagg = m[1];
    const src = tagg.match(/\bsrc="([^"]+)"/)?.[1];
    const alt = tagg.match(/\balt="([^"]*)"/)?.[1];
    if (!src || src !== image || alt === undefined) return { innehall: content, bild: null };
    return { innehall: content.slice(m[0].length), bild: { src, alt } };
}

/** Signaturen före FAQ-blocket, en gång. Saknas FAQ hamnar den sist. */
function injectSignatur(content: string, omtag = false): string {
    let i = content.indexOf('<FAQContainer');
    if (i < 0) return `${content}\n\n<ArtikelSignatur />\n`;
    // Omtagets mall: står FAQ-rubriken som H2 i MDX direkt före frågorna
    // hamnar signaturen före rubriken, inte mellan rubriken och frågorna.
    if (omtag) {
        const fore = content.slice(0, i).replace(/\s+$/, '');
        const radStart = fore.lastIndexOf('\n') + 1;
        if (/^## /.test(fore.slice(radStart))) i = radStart;
    }
    return `${content.slice(0, i)}<ArtikelSignatur />\n\n${content.slice(i)}`;
}

/**
 * Omtagets mall (validering 1 och 3, 2026-12-28): en enda H2 över frågorna.
 * Står en H2 i MDX direkt före <FAQContainer> ritar behållaren ingen egen
 * rubrik; annars ritar den "Vanliga frågor" med id vanliga-fragor. Frågorna
 * och FAQPage-schemat (ur frontmatter) är oförändrade. Sidor utan mall rörs inte.
 */
function omtagFaqRubrik(content: string): string {
    const i = content.indexOf('<FAQContainer>');
    if (i < 0) return content;
    const fore = content.slice(0, i).replace(/\s+$/, '');
    const sistaRad = fore.slice(fore.lastIndexOf('\n') + 1);
    const tagg = /^## /.test(sistaRad) ? '<FAQContainer utanRubrik="ja">' : '<FAQContainer rubrik="Vanliga frågor">';
    return content.slice(0, i) + tagg + content.slice(i + '<FAQContainer>'.length);
}

// CV-relaterade taggar som triggar template-showcase
const CV_RELATED_TAGS = ['cv', 'cv-mall', 'cv mall', 'cv mallar', 'cv-mallar', 'cv-bild', 'cv bild', 'cv-tips', 'cv-skapande'];

function isCvRelatedArticle(tags: string[] | undefined): boolean {
    if (!tags || tags.length === 0) return false;
    const lowered = tags.map(t => t.toLowerCase());
    return lowered.some(tag =>
        CV_RELATED_TAGS.some(cvTag => tag.includes(cvTag))
    );
}

// Funktion för att injicera CVTemplateShowcase i mitten av MDX-innehåll.
// Bara för CV-relaterade artiklar, meningslöst på t.ex. brev- eller
// intervju-artiklar.
function injectCVTemplateShowcase(content: string, tags: string[] | undefined): string {
    // Hoppa över för icke-CV-artiklar
    if (!isCvRelatedArticle(tags)) {
        return content;
    }

    // Redan innehåller CV showcase? Hoppa över injection
    if (content.includes('<CVTemplateShowcase') || content.includes('CVTemplateShowcase')) {
        return content;
    }

    // Dela upp innehållet i stycken
    const paragraphs = content.split('\n\n');

    // Om innehållet är för kort, lägg inte in showcase
    if (paragraphs.length < 6) {
        return content;
    }

    // Beräkna mitten av innehållet (runt 60% av vägen genom artikeln)
    const totalParagraphs = paragraphs.length;
    const middleIndex = Math.floor(totalParagraphs * 0.6);

    // Säkerställ att vi inte går utanför gränserna
    const insertIndex = Math.max(3, Math.min(middleIndex, totalParagraphs - 2));

    // Lägg in CV Template Showcase
    paragraphs.splice(insertIndex, 0, '\n<CVTemplateShowcase />\n');

    return paragraphs.join('\n\n');
}

/**
 * Tre relaterade artiklar på servern (urvalet i src/lib/artiklar/lasVidare.ts):
 * flest gemensamma taggar, sedan samma kluster närmast i tid, de nyaste bara
 * när klustret inte räcker.
 */
function relateradeArtiklar(alla: PostMeta[], slug: string, taggar: string[]): RelateradArtikel[] {
    return valjLasVidare(alla, slug, taggar).map((p) => ({
        slug: p.slug,
        titel: p.title,
        kategori: KLUSTER_ETIKETT[getCtaVariantForTags(p.tags)],
        bild: p.image,
        lasminuter: Math.max(1, Math.ceil((p.wordCount ?? 1000) / 200)),
    }));
}

// --- SIDKOMPONENTEN (ArticlePage) ---
export default async function ArticlePage({ params }: ArticlePageProps) {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    const post = getPostBySlug(slug);
    if (!post) {
        notFound();
    }
    const allPostsMeta = getAllPostsMeta();

    // Extract headings for SEO-optimized TOC
    const headings = filterH2Headings(extractHeadingsFromContent(post.content));

    // Klustret styr vilken CTA artikeln får (docs/plan-konvertering.md, C4).
    const cluster: CtaCluster = getCtaVariantForTags(post.frontmatter.tags);
    const verktyg = inlineVerktygForKluster(cluster, post.frontmatter.tags);
    const paket = paketForKluster(cluster, post.frontmatter.tags);
    // Avsändaren och datumen (redaktionen 2026-12): granskad ur frontmatter,
    // annars faktagranskningen för sidor med underlag, annars publiceringsdagen.
    const granskad = granskadDatum({ slug, date: post.frontmatter.date, granskad: post.frontmatter.granskad });
    const artikelRattelser = rattelser(post.frontmatter.rattelser);
    const relaterade = relateradeArtiklar(allPostsMeta, slug, post.frontmatter.tags || []);
    // Jobbsöket tar hela skalets reklam i artiklarna i JOBB_SKAL_SLUGAR
    // (aktivitetsrapporten, saas-lead 10.4): hjälteknappen, mobilknappen och
    // sidokortet leder till Sökta tjänster, och gratiskortet visas inte.
    const jobbSkal = JOBB_SKAL_SLUGAR.has(slug) ? JOBB_KORT_SLUGAR[slug] : undefined;
    const jobbSkalKort = jobbSkal ? JOBB_KORT[jobbSkal] : undefined;
    // Personlighetsartiklarna ligger i testklustret genom taggen
    // "personlighetstest", men hjälten och mobilknappen leder till
    // personlighetsprovets snabbtest, inte till logikprovet.
    const personlighet =
        cluster === 'test' && arPersonlighetsArtikel(post.frontmatter.tags, post.content)
            ? { harProv: harPersonlighetsprov(post.content) }
            : null;
    // Hjälteknappen, och mobilens fasta rad med samma text och mål: i
    // testklustret provet i artikelns egen typ (I-provet har sex uppgifter,
    // de andra fem) eller personlighetsprovet, i intervjuklustret provet som
    // fasta raden alltid lett till, i artikelns provtyp.
    const provTyp = artikelProvTyp(post.content);
    const vanligPrimar = jobbSkalKort ? { text: jobbSkalKort.knapp, href: jobbSkalKort.href } : hjalteKnapp(cluster, verktyg, provTyp, personlighet);
    // Omtagets mall (mall: omtag eller omtag-ram): hjältens knapp leder bara
    // till provet på sidan, aldrig ut ur sidan, så att sidan har högst två
    // uppmaningar. Utan prov på sidan står hjälten utan knapp. Mobilens fasta
    // rad lämnas som förut (plan v3, 3.2).
    const omtag = arOmtagsMall(post.frontmatter.mall);
    const primar = omtag ? omtagHjalte(post.content, provTyp) : vanligPrimar;
    const stickyKnapp = jobbSkalKort || cluster === 'test' ? (vanligPrimar ?? undefined) : cluster === 'interview' ? provHjalte(provTyp) : undefined;

    // Injicera båda komponenter i innehållet - UTAN att modifiera headings.
    // CV-showcasen bara för cv-klustret, inte för alla cv-taggade artiklar.
    // Artikelbilden flyttar till hjälten när den står först i texten med samma
    // src som frontmatter.image (del B 3.1): samma src och alt, inget annat.
    // Provkortet injiceras först, så att det hamnar på samma ställe i texten
    // som i dag. Signaturen före FAQ (del B 3.1, rad 2e).
    const { innehall: utanForstaBild, bild: forstaBild } = lyftForstaBild(
        // CRLF till LF: på Windows checkas MDX ut med CRLF och styckesdelningen
        // på tomrad hittade då inget stycke (kortet hamnade sist lokalt).
        // Övningskorten efter provrutan får provets typ (bron, uppgiftsvisning-gemensam-plan V7).
        markeraProvOvanfor(injectClusterCta(post.content.replace(/\r\n/g, '\n'), verktyg, omtag)),
        post.frontmatter.image
    );
    const hjalteBild =
        forstaBild ??
        (post.frontmatter.image ? { src: post.frontmatter.image, alt: post.frontmatter.imageAlt || post.frontmatter.title } : null);
    const contentWithBanner = injectSignatur(omtag ? omtagFaqRubrik(utanForstaBild) : utanForstaBild, omtag);
    const contentWithBannerAndCV =
        cluster === 'cv'
            ? injectCVTemplateShowcase(contentWithBanner, post.frontmatter.tags)
            : contentWithBanner;
    const articleFaqData: FaqItemData[] | undefined = post.frontmatter.faq;

    // Calculate reading time
    const wordCount = post.content.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200);

    // Definiera komponenter för MDX
    const components = {
        FAQContainer: FAQContainer,
        FAQItem: FAQItem,
        CustomImage: CustomImage,
        Link: Link,
        ArtikelSignatur: () => (
            <>
                <Signatur
                    publicerad={post.frontmatter.date}
                    publiceradText={datumText(post.frontmatter.date)}
                    uppdaterad={post.frontmatter.updated}
                    uppdateradText={post.frontmatter.updated ? datumText(post.frontmatter.updated) : undefined}
                    granskad={granskad}
                    granskadText={datumText(granskad)}
                    rattelser={artikelRattelser.map((r) => ({ ...r, datumText: datumText(r.datum) }))}
                />
                {/* Granskningsrutan (SEO-läget 2026-12-21): bara när frontmatter har granskning. */}
                {post.frontmatter.granskning ? (
                    <Granskning
                        granskning={post.frontmatter.granskning}
                        granskad={granskad}
                        granskadText={datumText(granskad)}
                        antalIKallraden={kallradLankar(post.content)}
                    />
                ) : null}
            </>
        ),
        UppsagningstidRaknare: UppsagningstidRaknare,
        LoneforhandlingsKalkylator: LoneforhandlingsKalkylator,
        // Intervjuprovet (docs/design/intervjuprov-spec-2026-09-23.md). Slugen
        // följer med till eventen och till signup_started:s source_page.
        Intervjuprov: (p: IntervjuprovProps) => <Intervjuprov {...p} slug={slug} />,
        // Personlighetsprovet (docs/design/rod-trad-prov-spec-2026-09-24.md).
        // Ankaret är målet för hjälteknappen "Gör snabbtestet gratis".
        Personlighetsprov: (p: PersonlighetsprovProps) => (
            <div id={PERSONLIGHET_ANKARE} className="scroll-mt-24">
                <Personlighetsprov {...p} slug={slug} />
            </div>
        ),
        // Färgerna i artiklarna om personlighet och färg (docs/plan-artiklar-personlighet-2026-12.md, kod 0).
        // Färgkortet länkar aldrig till sidan det står på. MDX tar bort
        // uttryck som lank={false} (next-mdx-remote 6, blockJS), så sidans
        // slug avgör i stället.
        FargkortArtikel: (p: FargkortArtikelProps) => <FargkortArtikel {...p} aktuellSlug={slug} />,
        FargerOversikt: FargerOversikt,
        FargKarta: FargKarta,
        // Lägg till konverteringskomponenter som kan användas i MDX
        // Aliaset bevaras för äldre MDX som skriver ut komponenten själv.
        BroadConversionBanner: () => <InlineKort cluster={cluster} verktyg={verktyg} slug={slug} />,
        // Provkortet med länken till testsidan i artiklar utanför testklustret
        // (analysen 2026-11-08, punkt 10). Egen variant i mätningen.
        TestKort: () => (
            <ProvKort
                cluster={cluster}
                slug={slug}
                etikett={TESTKORT_INTERVJU.etikett}
                rubrik={TESTKORT_INTERVJU.rubrik}
                text={TESTKORT_INTERVJU.text}
                variant="testkort"
            />
        ),
        // Provkortet per testtyp (SEO-planen för de nya testerna, 5.1).
        TypProvKort: (p: { typ: ProvKortTyp }) => <TypProvKort typ={p.typ} cluster={cluster} slug={slug} />,
        // Uppgift 1 i artikeln, provet startar på sidan (SEO-planen 4.2, våg 1 och 2).
        // Omtagets mall: provet får ankaret som hjältens knapp leder till, och
        // uppmaning 1 kan vara provdatumet (uppmaning="provdatum", plan v3 3.2).
        ArtikelProv: (p: { typ: string; uppmaning?: string }) =>
            omtag ? (
                <div id={OMTAG_PROV_ANKARE} className="scroll-mt-24">
                    <ArtikelProv typ={p.typ} slug={slug} cluster={cluster} uppmaning={p.uppmaning === 'provdatum' ? 'provdatum' : undefined} id={OVNING_PROV_ANKARE} />
                </div>
            ) : (
                <ArtikelProv typ={p.typ} slug={slug} cluster={cluster} id={OVNING_PROV_ANKARE} />
            ),
        // Omtagets komponenter (docs/rapporter/omtag-v3-komponenter-2026-12-28.md).
        // Övningskortets lösningsknapp (våg B, uppgiftsvisning-gemensam-plan-2026-12-29).
        VisaLosning: (p: { children: React.ReactNode; knapp?: string }) => <VisaLosning {...p} slug={slug} />,
        FaktaTabell: FaktaTabell,
        FaktaRad: FaktaRad,
        Fordelning: Fordelning,
        // Övningskortet (våg A, uppgiftsvisning-gemensam-plan-2026-12-29): uppgiften, svaren och lösningen i en ram.
        Ovning: (p: OvningProps) => <Ovning {...p} slug={slug} />,
        // Övningsrutan, korten per uppgiftstyp och "Vill du öva mer?" (plan-ovningar-i-artiklarna-bygge-2026-12-31).
        Ovningar: (p: { uppgifter: string; provovanfor?: string }) => <Ovningar {...p} slug={slug} />,
        TypKort: TypKort,
        OvaMer: OvaMer,
        NumeriskOvning: (p: { id: string }) => <NumeriskOvning {...p} slug={slug} />,
        KroppOvning: (p: { id: string }) => <KroppOvning {...p} slug={slug} />,
        VerbalOvning: (p: { id: string }) => <VerbalOvning {...p} slug={slug} />,
        OrdOvning: (p: { id: string; children: React.ReactNode }) => <OrdOvning {...p} slug={slug} />,
        // CV och brev i samma mall (byggordern H), arket och månadsbladet i
        // artikeln om aktivitetsrapporten (J och K).
        CvOchBrevPar: () => <CvOchBrevPar slug={slug} />,
        LoggaSoktJobb: () => <LoggaSoktJobb slug={slug} />,
        ManadsbladArtikel: ManadsbladArtikel,
        // Premiumpriset ur PLANS i löptext: "149 kr i månaden", under en
        // kampanj "99 kr första månaden, sedan 149 kr i månaden" (H2).
        PremiumPris: () => <MedKampanjPris text={premiumPris(PREMIUM_PLAN)} />,
        // Produktfilmen i testartiklarna, klicka för att spela (ArtikelFilm.tsx).
        Traningsfilm: () => <ArtikelFilm slug={slug} />,
        // Datablocket Så gick det på provet (innehållsplanen P3). Rubriken står som ## i MDX.
        ProvUtfall: () => <ProvUtfall matning={{ yta: 'artikel', slug, cluster }} />,
        AiExponeringTabell: AiExponeringTabell,
        MatrisUppgift: MatrisUppgift,
        MatrisFacit: MatrisFacit,
        // D4: uppgiften som är tagen ur banken, med facit (omtaget v3, avsnitt 6).
        UttagenUppgift: (p: { id: string; provovanfor?: string }) => <UttagenOvning id={p.id} provovanfor={p.provovanfor} slug={slug} />,
        SpatialUppgift: SpatialUppgift,
        SpatialFacit: SpatialFacit,
        VikningExempel: VikningExempel,
        TarningsUppgift: TarningsUppgift,
        TarningsFacit: TarningsFacit,
        TarningExempel: TarningExempel,
        TarningVand: TarningVand,
        OrdUppgift: OrdUppgift,
        CVTemplateShowcase: CVTemplateShowcase,
        PersonligtBrevTemplateShowcase: BrevMallVisning,
        InteractiveCVShowcase: CvMallVisning,
        InteractiveLetterShowcase: BrevMallVisning,
        PersonligtBrevExample: PersonligtBrevExample,
        PersonligtBrevExampleLarare: PersonligtBrevExampleLarare,
        PersonligtBrevExampleBarnskotare: PersonligtBrevExampleBarnskotare,
        PersonligtBrevExampleLakare: PersonligtBrevExampleLakare,
        PersonligtBrevExampleSommarjobb: PersonligtBrevExampleSommarjobb,
        PersonligtBrevExampleSjukskoterska: PersonligtBrevExampleSjukskoterska,
        PersonligtBrevExamplePersonligAssistent: PersonligtBrevExamplePersonligAssistent,
        PersonligtBrevExampleAdministrator: PersonligtBrevExampleAdministrator,
        PersonligtBrevExampleSaljare: PersonligtBrevExampleSaljare,
        PersonligtBrevExampleForskollarare: PersonligtBrevExampleForskollarare,
        PersonligtBrevExampleButikssaljare: PersonligtBrevExampleButikssaljare,
        PersonligtBrevExampleEngelska: PersonligtBrevExampleEngelska,
        PersonligtBrevExampleLagerarbetare: PersonligtBrevExampleLagerarbetare,
        PersonligtBrevExampleVardOmsorg: PersonligtBrevExampleVardOmsorg,
        PersonligtBrevExampleEkonomiassistent: PersonligtBrevExampleEkonomiassistent,
        PersonligtBrevExampleReceptionist: PersonligtBrevExampleReceptionist,
        PersonligtBrevExampleUtanErfarenhet: PersonligtBrevExampleUtanErfarenhet,
        PersonligtBrevExampleIngenjor: PersonligtBrevExampleIngenjor,
        PersonligtBrevExampleIT: PersonligtBrevExampleIT,
        PersonligtBrevExampleKurator: PersonligtBrevExampleKurator,
        PersonligtBrevExampleStadare: PersonligtBrevExampleStadare,
        PersonligtBrevExampleHandlaggare: PersonligtBrevExampleHandlaggare,
        PersonligtBrevExampleUtbildning: PersonligtBrevExampleUtbildning,
        PersonligtBrevPreview: PersonligtBrevPreview,
        LayoutFormatExample: LayoutFormatExample,
        CoverLetterHeaderExample: CoverLetterHeaderExample,
        CVExample: CVExample,
        // Automatisk ID-generering för h2 headings - SEO-optimerad. Ett
        // uttryckligt id skrivs som suffixet [#id] (src/lib/artiklar/rubrikId.ts).
        h2: (props: any) => {
            const { children, id: eget } = rubrikBarn(props.children);
            const text = typeof children === 'string' ? children : '';
            const id = eget ?? idUrText(text, 'section');
            return <h2 id={id} {...props}>{children as React.ReactNode}</h2>;
        },
        // Automatisk ID-generering för h3 headings
        h3: (props: any) => {
            const { children, id: eget } = rubrikBarn(props.children);
            const text = typeof children === 'string' ? children : '';
            const id = eget ?? idUrText(text, 'subsection');
            return <h3 id={id} {...props}>{children as React.ReactNode}</h3>;
        },
        img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
            if (!props.src) {
                console.warn(`MDX img tag in article "${slug}" is missing src attribute.`);
                return null;
            }
            const customImageProps = {
                src: props.src,
                alt: props.alt || `Bild i artikeln ${post.frontmatter.title}`,
                slug: slug
            };
            return <CustomImage {...customImageProps} />;
        },
        a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
            const href = props.href || '';
            if (href.startsWith('/') || href.startsWith('#')) {
                return <Link href={href} {...props}>{props.children}</Link>;
            }
            return <a target="_blank" rel="noopener noreferrer" {...props} />;
        },
    };

    // Generera schema-skript med TOC-data för SEO
    const articleSchemaScript = generateEnhancedArticleSchema(post, slug, headings);
    const faqSchemaScript = generateFaqSchema(articleFaqData);
    const howToSchemaScript = generateHowToSchema(post.frontmatter.howto, slug);

    // BreadcrumbList JSON-LD för SEO
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Hem",
                "item": "https://www.jobbcoach.ai"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Artiklar",
                "item": "https://www.jobbcoach.ai/artiklar"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": post.frontmatter.title,
                "item": `https://www.jobbcoach.ai/artiklar/${slug}`
            }
        ]
    };
    const breadcrumbSchemaScript = (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            key="breadcrumb-schema"
        />
    );

    return (
        <>
            <ArtikelRam
                slug={slug}
                title={post.frontmatter.title}
                description={post.frontmatter.description}
                date={post.frontmatter.date}
                tags={post.frontmatter.tags}
                readingTime={readingTime}
                granskad={granskad}
                headings={headings}
                cluster={cluster}
                paket={paket}
                relaterade={relaterade}
                // Testklustret: provet i artikelns egen typ (byggordern L).
                primar={primar}
                bild={hjalteBild}
                slut={paket && paket !== 'gratis' ? <SlutKort paket={paket} cluster={cluster} slug={slug} /> : null}
                sticky={<StickyMobileCTA cluster={cluster} slug={slug} label={stickyKnapp?.text} href={stickyKnapp?.href} />}
                sido={jobbSkal ? <SidoJobbKort variant={jobbSkal} cluster={cluster} slug={slug} /> : undefined}
                // Omtagets mall: inget paketkort med pris i sidospalten, som står bredvid öppningen (plan v3, 3.2).
                utanSidokort={omtag}
            >
                {/* Varje tabell får ramen runt sig, så att den fyller ramen (2026-12-21). */}
                <MDXRemote source={contentWithBannerAndCV} components={components} options={{ mdxOptions: { remarkPlugins: [remarkTabellram] } }} />

                {/* Jobbsökets kort efter texten (publikt omgång 3, SEO-beskedet avsnitt 20):
                    läggs till i artiklarna om matchning och uppföljning, ersätter inget kort. */}
                {JOBB_KORT_SLUGAR[slug] ? <JobbKort variant={JOBB_KORT_SLUGAR[slug]} cluster={cluster} slug={slug} /> : null}

                {/* Artiklar utan produkt: gratiskortet sist i texten. */}
                {paket === 'gratis' && !jobbSkal ? <GratisKort cluster={cluster} slug={slug} position="final" /> : null}
            </ArtikelRam>

            {/* Schema markup */}
            {articleSchemaScript}
            {faqSchemaScript}
            {howToSchemaScript}
            {breadcrumbSchemaScript}
        </>
    );
}