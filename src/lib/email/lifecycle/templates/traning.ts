// src/lib/email/lifecycle/templates/traning.ts
// =============================================================================
// De två mejlen som svarar på något personen själv gjort. Urvalet görs av
// scheduleTraningsmejl i runner.ts; shouldSend räknar om läget vid sändning.
//
//   pass_dag2_<dag>          Genomgången, morgonen efter första Nivåkollen,
//                            07:00. En fråga som blev fel förklaras redan i
//                            mejlet, med bankens förklaring till just det
//                            svaret (missad.server.ts). Genomgången är gratis
//                            för alla, så mejlet säljer inget.
//   dagen_fore_provet_<dag>  08:00 dagen före provdatumet. Lugn text med
//                            personens egna siffror, ingen press och inget köp.
//
// vecka_utan_datum är borttaget 2026-12-30: Veckans uppgift tar platsen.
// Passet kan göras mellan morgonkörningen och klockslaget: då avbryter
// avbrytSchemalagtPassmejl (traningsmejl.ts) mejlet hos Resend.
// =============================================================================

import type { LifecycleContext, LifecycleEmail } from '../types';
import {
  DAGEN_FORE_KLOCKA,
  DAGEN_FORE_PROVET_TYPE,
  PASS_DAG2_KLOCKA,
  PASS_DAG2_TYPE,
  lasForstaStarter,
  lasPlaner,
  lasSkickade,
  mejlDag,
  passGjortDag,
  rymsTill,
  stockholmKlockslag,
  type ForstaStart,
  type StartKind,
  type Traningsmejl,
} from '../traningsmejl';
import { hittaMissad } from '../missad.server';
import { lasForberedelse } from '../forberedelse';
import { dagSthlm, laggTill } from '@/lib/traning/datum';
import { sessionHref } from '@/lib/traning/rutter';
import { figurUrl } from '../../figurlank';
import { escapeHtml } from './layout';
import { knapp, ritaMejl, stycke, styckeMedRubrik, talrad, vaggText } from './skal';

export { PASS_DAG2_TYPE, DAGEN_FORE_PROVET_TYPE };

const HEM = '/dashboard/tester';

/** Raden efter ämnet i inkorgen. */
const FRAGAN: Record<StartKind, string> = {
  matris: 'Så hänger figurerna ihop.',
  figurserie: 'Så hänger figurerna ihop.',
  talserie: 'Så hänger talserien ihop.',
  spatial: 'Så går det till, steg för steg.',
  ordforrad: 'Ett ord som är lätt att blanda ihop.',
  deduktiv: 'Så följer slutsatsen.',
  verbal: 'Se vad i texten som avgjorde.',
  numerisk: 'Se hur uträkningen går till.',
};

const RUBRIK: Record<StartKind, string> = {
  matris: 'Regeln i figuren',
  figurserie: 'Regeln i serien',
  talserie: 'Regeln i serien',
  spatial: 'Så går det till',
  ordforrad: 'Lätt att blanda ihop',
  deduktiv: 'Det här måste gälla',
  verbal: 'Därför blev det fel',
  numerisk: 'Därför blev det fel',
};

const RAKNEORD = ['noll', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];
const ord = (n: number) => RAKNEORD[n] ?? String(n);

async function ryms(ctx: LifecycleContext, typ: Traningsmejl): Promise<boolean> {
  return rymsTill((await lasSkickade(ctx.admin, [ctx.userId])).get(ctx.userId) ?? [], typ);
}

async function forstaStart(ctx: LifecycleContext): Promise<ForstaStart | null> {
  return (await lasForstaStarter(ctx.admin, [ctx.userId])).get(ctx.userId) ?? null;
}

function genomgangLank(start: ForstaStart | null): string {
  if (!start) return HEM;
  if (start.via === 'grundtest' && start.slug) return `/dashboard/tester/${start.slug}`;
  return start.sessionId ? sessionHref(start.sessionId) : HEM;
}

export const passDag2Mejl: LifecycleEmail = {
  type: PASS_DAG2_TYPE,
  shouldSend: async (ctx) => {
    const dag = mejlDag(ctx.metadata);
    // En rad som misslyckades i går och försöks igen i dag gäller fel dag.
    if (dag !== dagSthlm()) return false;
    if (!(await ryms(ctx, PASS_DAG2_TYPE))) return false;
    const start = await forstaStart(ctx);
    if (start?.forsta !== laggTill(dag, -1)) return false;
    // Tyst om dagens pass redan är gjort.
    return !(await passGjortDag(ctx.admin, ctx.userId, dag));
  },
  render: async (ctx) => {
    const start = await forstaStart(ctx);
    let answers: unknown = null;
    if (start?.sessionId) {
      const { data, error } = await (ctx.admin as any)
        .from('logic_test_v4_sessions').select('answers').eq('id', start.sessionId).eq('user_id', ctx.userId).maybeSingle();
      if (error) throw error;
      answers = data?.answers;
    }
    const { missad, antalFel, antal } = hittaMissad(start?.kind ?? 'matris', answers);
    const lank = genomgangLank(start);
    const vad = start?.via === 'grundtest' ? 'grundtestet' : 'Nivåkollen';
    const bas = {
      typ: PASS_DAG2_TYPE,
      userId: ctx.userId,
      farg: 'tran' as const,
      darfor: `Du får det här för att du gjorde ${vad} i går.`,
    };
    const skickaVid = stockholmKlockslag(mejlDag(ctx.metadata), PASS_DAG2_KLOCKA).toISOString();

    if (missad && start) {
      const preheader = FRAGAN[start.kind];
      const vagg = missad.figur
        ? `<img src="${escapeHtml(figurUrl(missad.figur.sort, missad.figur.id))}" width="260" alt="${/-c-(par|tre)-/.test(missad.figur.id) ? 'Tärningarna i uppgiften' : /-c-antal-/.test(missad.figur.id) ? 'Kroppen i uppgiften' : 'Uppgiften med rätt svar inramat'}" style="display:block;width:260px;max-width:100%;height:auto;border:0;">`
        : missad.serie
          ? talrad(missad.serie.tal, missad.serie.ratt)
          : missad.ord
            ? vaggText(missad.ord.ord, true) + vaggText(`${missad.ord.motsats ? 'motsatsen är' : 'betyder ungefär'} ${missad.ord.ratt}`)
            : `<table role="presentation" width="100%" cellpadding="0" cellspacing="7" border="0">${(missad.villkor ?? [])
                .map((v) => `<tr><td style="padding:11px 14px;background-color:#FFFFFF;border-radius:10px;font-family:Inter,Arial,Helvetica,sans-serif;font-size:15px;line-height:1.45;color:#1E2654;">${escapeHtml(v)}</td></tr>`)
                .join('')}</table>`;
      // En kort regel är rubriken. En lång läses bättre som text.
      const regel = missad.regel?.replace(/\.$/, '') ?? null;
      const kort = regel !== null && regel.length <= 60;
      const kvar = antalFel - 1;
      return {
        subject: 'Den här missade du i går',
        preheader,
        skickaVid,
        html: ritaMejl({
          ...bas,
          preheader,
          vagg,
          rubrik: kort ? regel : RUBRIK[start.kind],
          kropp:
            (regel && !kort ? stycke(`${regel}.`) : '') +
            styckeMedRubrik('Ditt svar:', missad.misstag) +
            (kvar > 0
              ? stycke(`${kvar === 1 ? 'En annan uppgift' : `${ord(kvar)[0].toUpperCase()}${ord(kvar).slice(1)} andra uppgifter`} blev också fel. Genomgången ligger klar.`)
              : '') +
            knapp(kvar > 1 ? `Se de ${ord(kvar)} andra` : kvar === 1 ? 'Se den andra' : 'Visa genomgången', lank, PASS_DAG2_TYPE),
        }),
      };
    }

    const allaRatt = antal > 0 && antalFel === 0;
    const preheader = 'Varje uppgift med ditt svar, rätt svar och förklaringen.';
    return {
      subject: allaRatt ? 'Du hade alla rätt i går' : `Din genomgång av ${vad} är klar`,
      preheader,
      skickaVid,
      html: ritaMejl({
        ...bas,
        preheader,
        vagg: antal > 0 ? vaggText(`${antal - antalFel} av ${antal} rätt`, true) : vaggText('Genomgången är klar', true),
        rubrik: allaRatt ? 'Alla rätt' : 'Börja med dem du missade',
        kropp:
          stycke(
            allaRatt
              ? 'I genomgången ser du regeln bakom varje uppgift, om du vill kontrollera att du tänkte rätt.'
              : 'I genomgången ser du varje uppgift med ditt svar, rätt svar och förklaringen.'
          ) + knapp('Visa genomgången', lank, PASS_DAG2_TYPE),
      }),
    };
  },
};

export const dagenForeProvetMejl: LifecycleEmail = {
  type: DAGEN_FORE_PROVET_TYPE,
  shouldSend: async (ctx) => {
    const dag = mejlDag(ctx.metadata);
    if (dag !== dagSthlm()) return false;
    if (!(await ryms(ctx, DAGEN_FORE_PROVET_TYPE))) return false;
    // Datumet ska fortfarande vara i morgon: flyttat eller borttaget, inget mejl.
    const p = (await lasPlaner(ctx.admin, [ctx.userId])).get(ctx.userId);
    return p?.provdatum === laggTill(dag, 1);
  },
  render: async (ctx) => {
    const f = await lasForberedelse(ctx.admin, ctx.userId);
    const preheader = f.bast ? `Du är bäst på ${f.bast.namn}.` : 'Lycka till i morgon.';
    const langsam = f.langsammaFel;
    return {
      subject: 'I morgon är det dags. Två saker att ha med dig.',
      preheader,
      skickaVid: stockholmKlockslag(mejlDag(ctx.metadata), DAGEN_FORE_KLOCKA).toISOString(),
      html: ritaMejl({
        typ: DAGEN_FORE_PROVET_TYPE,
        userId: ctx.userId,
        preheader,
        farg: 'tran',
        vagg: f.bast
          ? vaggText(`${f.bast.ratt} av ${f.bast.antal}`, true) + vaggText(`på din senaste omgång ${f.bast.namn}`)
          : vaggText('Lycka till i morgon', true),
        rubrik: f.omgangar > 1 ? `Du har övat ${f.omgangar <= 12 ? ord(f.omgangar) : f.omgangar} gånger` : 'I morgon är det dags',
        kropp:
          styckeMedRubrik(
            'Hoppa hellre än fastna.',
            langsam
              ? `När du svarar fel har du i snitt suttit ${langsam.fel} sekunder med uppgiften, mot ${langsam.ratt} när du svarar rätt.`
              : 'Kommer du inte vidare på en uppgift, välj det du tror mest på och gå till nästa.'
          ) +
          styckeMedRubrik('Sitt ostört.', 'De flesta prov går inte att pausa när de har startat. Ladda datorn och lägg undan telefonen.') +
          stycke('Lycka till i morgon.') +
          knapp('Värm upp i lugn och ro', HEM, DAGEN_FORE_PROVET_TYPE, true),
        darfor: 'Du får det här för att du lade in ditt provdatum.',
      }),
    };
  },
};
