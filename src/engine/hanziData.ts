import type { CharacterJson } from 'hanzi-writer'

const cache = new Map<string, CharacterJson>()

export async function loadHanziData(char: string): Promise<CharacterJson> {
  const hit = cache.get(char)
  if (hit) return hit
  const url = `${import.meta.env.BASE_URL}hanzi/${encodeURIComponent(char)}.json`
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Không có dữ liệu nét cho ${char}`)
  const data = (await response.json()) as CharacterJson
  cache.set(char, data)
  return data
}
