import React from 'react';

/**
 * Frågorna i artiklarna (docs/design/analys-artiklar-2026-09-23.html,
 * avsnitt 5). Rubriken är oförändrad, eftersom den står i rubrikträdet som
 * Google läser (SEO-spärrlistan punkt 3). Serverkomponent.
 *
 * Omtagets mall (plan v3, validering 1 och 3, 2026-12-28): artikelsidan
 * sätter utanRubrik när MDX redan har FAQ-rubriken som H2 direkt före, och
 * rubrik="Vanliga frågor" annars, så att sidan får en enda H2. Sidor utan
 * mall får rubriken som förut. Attributen är text (MDX tar bort uttryck).
 */
interface FAQContainerProps {
  children: React.ReactNode;
  /** Omtagets mall: ingen egen rubrik, MDX har den. */
  utanRubrik?: string;
  /** Omtagets mall: egen rubriktext, med id vanliga-fragor. */
  rubrik?: string;
}

const RUBRIK_KLASS = 'font-display text-[26px] font-bold leading-[31px] tracking-[-0.02em] text-ink-1';

const FAQContainer: React.FC<FAQContainerProps> = ({ children, utanRubrik, rubrik }) => {
  return (
    <div className={utanRubrik ? 'not-prose faq-container mb-12 mt-4' : 'not-prose faq-container my-12'}>
      {utanRubrik ? null : rubrik ? (
        <h2 id="vanliga-fragor" className={RUBRIK_KLASS}>
          {rubrik}
        </h2>
      ) : (
        <h2 className={RUBRIK_KLASS}>Vanliga Frågor (FAQ)</h2>
      )}
      <div className={utanRubrik ? 'space-y-2' : 'mt-4 space-y-2'}>{children}</div>
    </div>
  );
};

export default FAQContainer;
