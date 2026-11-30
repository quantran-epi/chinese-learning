import first from '../../data/generated/grammar-extra.json'
import second from '../../data/generated/grammar-extra-2.json'
import type { GrammarPoint } from '../types'

// Curated, reviewed grammar points that complement the source-derived index.
export const extraGrammar: GrammarPoint[] = [...first, ...second] as GrammarPoint[]
