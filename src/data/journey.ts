import guide from '../../data/generated/journey-guide.json'
import guide2 from '../../data/generated/journey-guide-2.json'
import type { Dialogue, GrammarPoint, HskLevel } from '../types'
import { dialogues as seedDialogues, extraDialogues } from './dialogues'

export interface JourneyCheck {
  prompt: string
  options: string[]
  answer: string
  why: string
}

export interface JourneyStage {
  id: string
  title: string
  hsk: HskLevel
  goal: string
  before: string
  notice: string
  practice: string
  reuse: string
  grammarIds: string[]
  dialogueIds: string[]
  check: JourneyCheck[]
}

export interface JourneyDialogue extends Dialogue {
  stageId: string
}

export const journeyStages = [...guide.stages, ...guide2.stages] as JourneyStage[]
export const journeyDialogues = [...guide.dialogues, ...guide2.dialogues] as JourneyDialogue[]
export const allDialogues: Dialogue[] = [...seedDialogues, ...extraDialogues, ...journeyDialogues]
export const stageById = new Map(journeyStages.map((s) => [s.id, s]))
export const dialogueById = new Map(allDialogues.map((d) => [d.id, d]))

export function stageGrammar(stage: JourneyStage, allGrammar: GrammarPoint[]) {
  return stage.grammarIds.map((id) => allGrammar.find((g) => g.id === id)).filter((g): g is GrammarPoint => !!g)
}

export function stageDialogues(stage: JourneyStage) {
  return stage.dialogueIds.map((id) => dialogueById.get(id)).filter((d): d is Dialogue => !!d)
}
