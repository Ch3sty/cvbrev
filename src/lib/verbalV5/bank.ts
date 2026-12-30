/** Bankerna i underlagsversion 5. Serverkod: de bär facit. */
import grund from './bank-grund.json'
import avancerad from './bank-avancerad.json'
import expert from './bank-expert.json'
import type { Expert5, Text5 } from './typer'

export const GRUND5 = grund as unknown as Text5[]
export const AVANCERAD5 = avancerad as unknown as Text5[]
export const EXPERT5 = expert as unknown as Expert5[]

/** Texter per nivåtest: 6 texter och 24 uppgifter på 15 minuter. */
export const TEXTER_PER_TEST5 = 6
export const UPPGIFTER_PER_TEXT5 = 4
export const UPPGIFTER_PER_TEST5 = TEXTER_PER_TEST5 * UPPGIFTER_PER_TEXT5
/** Expert: av de sex är så många frågor med fyra svar, resten två texter eller argument med tre svar. */
export const EXPERT_FYRA_SVAR = 2
