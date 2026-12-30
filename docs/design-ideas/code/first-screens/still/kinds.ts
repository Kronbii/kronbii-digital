/** The calm first screens, in the order they are shown. */
export const CALM = [
  'line',
  'sheet',
  'both',
  'rings',
  'proof',
  'bothproof',
  'bothrings',
  'paper',
  'sun',
  'mobile',
  'wire',
] as const
export type CalmKind = (typeof CALM)[number]
