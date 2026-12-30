import AdminVagg from '@/components/admin/ny/AdminVagg'
import ForsokIgen from '@/components/admin/kunder/ForsokIgen'
import Golv from '@/components/rum/Golv'
import LyftKort from '@/components/rum/LyftKort'

export default function KundFel({ rubrik }: { rubrik: string }) {
  return (
    <>
      <AdminVagg namn="Användare">
        <h1 className="pb-4 pt-3 text-h1 text-vagg-ink">{rubrik}</h1>
      </AdminVagg>
      <Golv lyft>
        <LyftKort label="Fel" titel="Databasen svarade inte" text="Inget är ändrat. Försök igen om en stund." handling={<div><ForsokIgen /></div>} />
      </Golv>
    </>
  )
}
