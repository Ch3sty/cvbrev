/** Håller ihop en uträkning ("83 − 36 = 47") så att den inte bryts mitt i raden. */
export const hallIhop = (text: string): string => text.replace(/([\d)]) ([−+×÷=]) (?=[−\d(])/g, '$1\u00a0$2\u00a0')
