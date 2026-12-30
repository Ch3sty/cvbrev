'use client';
// Lösningen i artiklarna: vridningen på brädet, och stegen när uppgiften inte
// har en egen lösningstext som redan går igenom dem.
import { TarningGenomgang, TarningScen } from './TarningVy';
import type { Vy } from './tarning';

export default function TarningLosning({ id, a, b, A, B, medSteg = false }: { id: string; a: Vy; b: Vy; A: string; B: string; medSteg?: boolean }) {
  const val = { nyckel: id, par: [{ a, b, A, B, flik: '' }], start: 0 };
  if (medSteg) return <div className="my-4 max-w-[640px]"><TarningGenomgang {...val} brett /></div>;
  return (
    <div className="not-prose tarn-brade my-4 max-w-[400px]">
      <TarningScen {...val} />
    </div>
  );
}
