/**
 * Laddar den sparade profilen i appens ram: väggen med toppraden, testets
 * namn och rubriken som skelett, och det första kortet på golvet. Sidan är
 * serverrenderad, så det här syns bara under en navigering.
 */

import Topprad from '@/components/rum/Topprad'

const V = 'skelett-vagg'

export default function ProfilLaddar() {
  return (
    <div className="pers-res flex flex-1 flex-col bg-golv font-sess-text" aria-busy="true">
      <div className="pers-res-vagg">
        <div className="pers-res-inre">
          <Topprad />
          <div role="status" aria-label="Laddar" className="pers-vagg-topp pers-vagg-topp-ram">
            <div className="min-w-0 flex-1">
              <div className={`${V} h-4 w-40`} />
              <div className={`${V} mt-1.5 h-3 w-28`} />
            </div>
          </div>
          <div className={`${V} mt-1 h-3 w-24`} />
          <div className={`${V} mt-3 h-8 w-[70%] lg:h-11 lg:w-[46%]`} />
          <div className={`${V} mt-3 h-[14px] w-[60%]`} />
        </div>
      </div>
      <div className="pers-res-golv">
        <div className="pers-res-inre">
          <div className="pers-golv-forst h-40 rounded-[20px] bg-papper" />
        </div>
      </div>
    </div>
  )
}
