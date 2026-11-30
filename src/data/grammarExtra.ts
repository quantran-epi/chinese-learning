import extra from '../../data/generated/grammar-extra.json'
import type { GrammarPoint } from '../types'

// Curated, reviewed grammar points that complement the source-derived index.
export const extraGrammar: GrammarPoint[] = extra as GrammarPoint[]
