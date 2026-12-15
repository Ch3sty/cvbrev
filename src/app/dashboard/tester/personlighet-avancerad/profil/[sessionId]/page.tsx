// Den sparade profilen i appens ram (ProfilSida). Direkt efter testet visas
// resultatet i sessionsramen på test/[sessionId]/results.
import ProfilSida from '@/components/personlighet/resultat/ProfilSida'

export default async function PersonlighetProfil({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params
  return <ProfilSida sessionId={sessionId} testType="personlighet-avancerad" />
}
