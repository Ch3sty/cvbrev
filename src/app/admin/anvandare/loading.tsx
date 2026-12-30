import AdminVagg from '@/components/admin/ny/AdminVagg'
import Golv from '@/components/rum/Golv'

export default function Laddar() {
  return (
    <>
      <AdminVagg namn="Användare">
        <div role="status" className="animate-pulse pb-1 pt-3 motion-reduce:animate-none">
          <span className="sr-only">Läser användarna</span>
          <span className="block h-11 w-3/4 max-w-md rounded-xl bg-white/[.08]" />
          <span className="mt-6 block h-[98px] rounded-2xl bg-white/[.06]" />
        </div>
      </AdminVagg>
      <Golv lyft>
        <div aria-hidden="true" className="relative z-[2] -mt-[30px] rounded-2xl bg-papper p-4 shadow-lyft lg:p-7">
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} className="flex h-[68px] animate-pulse items-center gap-4 motion-reduce:animate-none">
              <span className="h-11 w-11 shrink-0 rounded-full bg-papper-2" />
              <span className="h-5 w-44 rounded-lg bg-papper-2" />
              <span className="ml-auto h-7 w-24 rounded-lg bg-papper-2" />
            </div>
          ))}
        </div>
      </Golv>
    </>
  )
}
