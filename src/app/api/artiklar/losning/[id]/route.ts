// /api/artiklar/losning/<id>
// Lösningen på en av artiklarnas egna uppgifter, för spelaren i övningskortet.
// Stegen i ord står redan i sidans HTML; det här är det spelaren behöver för
// att rita dem. Byggs en gång och ligger i CDN:et. Bara artiklarnas egna
// uppgifter, aldrig bankens.
import { NextResponse } from 'next/server';
import { artikelFigur, artikelFigurIdn } from '@/lib/artikelfigurer/figurer6.server';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return artikelFigurIdn().map((id) => ({ id }));
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const f = artikelFigur((await params).id);
  return f ? NextResponse.json(f.facit) : NextResponse.json({ fel: 'finns_inte' }, { status: 404 });
}
