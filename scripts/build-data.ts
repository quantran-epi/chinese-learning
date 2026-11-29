import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import type { Exercise, HskLevel, Word } from '../src/types'
import { words as curated } from '../src/data/words'

const raw = JSON.parse(readFileSync('data/generated/hsk-words-raw.json', 'utf8')) as Record<string, { h: string; p: string; m: string; pos?: string }[]>
const extraRaw = JSON.parse(readFileSync('data/generated/hsk-words-raw-7-9.json', 'utf8')) as { h: string; p: string; m: string; pos?: string }[]
for (const level of [5, 6, 7]) {
  const source = level === 7 ? extraRaw : JSON.parse(readFileSync(`data/generated/hsk-words-raw-${level}.json`, 'utf8'))
  raw[String(level)] = source as { h: string; p: string; m: string; pos?: string }[]
}

// Vietnamese translations for HSK5-9, keyed by hanzi|pinyin.
const viExtra: Record<string, string> = {}
for (let i = 1; i <= 6; i++) {
  const path = `data/generated/vi-translate-out-${i}.json`
  if (existsSync(path)) Object.assign(viExtra, JSON.parse(readFileSync(path, 'utf8')))
}

// Homographs share one Vietnamese gloss key; disambiguate by pinyin at build time.
const wordFixes: Record<string, string> = {
  '不|bù': 'không',
  '得|dé': 'được; nhận được',
  '得|děi': 'phải; cần phải',
  '过|guò': 'đi qua; trải qua; ăn mừng',
  '过|guo': 'đã từng (trợ từ kinh nghiệm)',
  '重|chóng': 'lại; lặp lại',
  '重|zhòng': 'nặng; nghiêm trọng',
  '有些|yǒuxiē': 'một số',
  '红绿灯|hóng-lǜdēng': 'đèn giao thông',
  '红绿灯|hónglǜdēng': 'đèn giao thông',
  '不动产|búdòngchǎn': 'tài sản bất động (không di dời được, thuật ngữ pháp lý)',
  '房地产|fángdìchǎn': 'nhà đất/bất động sản (lĩnh vực kinh doanh nhà đất)',
  '星球|xīngqiú': 'thiên thể; quả cầu trên bầu trời',
  '行星|xíngxīng': 'hành tinh',
  // ponytail: source glosses kept an English tail after the Vietnamese sense; drop it at build time instead of hand-editing six translation files.
  '好评|hǎopíng': 'đánh giá tốt',
  '偏旁|piānpáng': 'bộ chữ',
  '部首|bùshǒu': 'bộ thủ',
  '兜售|dōushòu': 'bán rong; chào hàng; rao bán',
  '逗留|dòuliú': 'lưu lại; ở lại; tạm dừng',
  '断裂|duànliè': 'gãy; nứt; đứt gãy',
  '额外|éwài': 'thêm; ngoài; phụ thêm',
  '讹诈|ézhà': 'tống tiền; lừa gạt; đòi tiền vô lý',
  '遏制|èzhì': 'kiềm chế; kìm hãm; ngăn chặn',
  '发射|fāshè': 'phóng; bắn; phát tín hiệu',
  '发源|fāyuán': 'bắt nguồn; khởi nguồn',
  '乏力|fálì': 'mệt; thiếu sức; yếu sức',
  '法治|fǎzhì': 'pháp trị; cai trị bằng luật',
  '翻新|fānxīn': 'đổi mới; tu sửa lại; làm mới',
  '繁多|fánduō': 'nhiều; phong phú; đa dạng',
  '反驳|fǎnbó': 'bác bỏ; phản biện; phản đối',
  '返还|fǎnhuán': 'trả lại; hoàn trả',
  // ponytail: translation chunks left source Chinese or English fragments after the Vietnamese gloss; cover only the affected keys and block leftovers in validation.
  '各自|gèzì': 'mỗi người; riêng',
  '生肖|shēngxiào': 'con giáp',
  '串|chuàn': 'xâu; chuỗi',
  '高端|gāoduān': 'cao cấp; đầu bảng',
  '俱乐部|jùlèbù': 'câu lạc bộ',
  '联想|liánxiǎng': 'liên tưởng; gợi nhớ',
  '论坛|lùntán': 'diễn đàn',
  '偶像|ǒuxiàng': 'thần tượng; ngẫu tượng',
  '上述|shàngshù': 'nói trên; đã nêu ở trên',
  '神经|shénjīng': 'dây thần kinh; thần kinh',
  '师父|shīfu': 'sư phụ; thầy',
  '收藏|shōucáng': 'sưu tầm; cất giữ',
  '弹性|tánxìng': 'độ đàn hồi; tính linh hoạt',
  '外交|wàijiāo': 'ngoại giao; đối ngoại',
  '危机|wēijī': 'khủng hoảng; nguy cơ',
  '纱|shā': 'vải mỏng; lưới',
  '师资|shīzī': 'đội ngũ giáo viên',
  '藤蔓|téngwàn': 'dây leo',
  '统筹|tǒngchóu': 'thống nhất tính toán',
  '无赖|wúlài': 'lưu manh; vô lễ',
  '胸怀|xiōnghuái': 'lòng dạ; tâm trí',
  '演绎|yǎnyì': 'diễn giải; suy diễn',
  '有条不紊|yǒutiáo-bùwěn': 'có trật tự; ngăn nắp',
  '约定俗成|yuēdìng-súchéng': 'theo thói quen hình thành; thành thông lệ',
  '主宰|zhǔzǎi': 'chủ tể; làm chủ',
  '纵然|zòngrán': 'dù; dù cho',
  '空|kòng': 'rảnh rỗi, dành thời gian (đọc kòng)',
  '地方|dìfāng': 'địa phương; khu vực',
  '谁|shéi': 'ai? người nào? (đọc shéi)',
  '谁|shuí': 'ai? người nào? (đọc shuí)',
  '熟|shóu': 'chín; quen (đọc shóu)',
  '熟|shú': 'chín; quen (đọc shú)',
  '花|huā': 'hoa; bông hoa; chi tiêu',
  '面|miàn': 'mặt; bề mặt; phương diện'
}
const stripPos = (s: string) => s.replace(/^(?:(?:n|v|adj|adv|conj|prep|pron|num|num_mw|mw)(?:\s*,\s*(?:n|v|adj|adv|conj|prep|pron|num|num_mw|mw))*):\s*/i, '')
// ponytail: source pinyin differs from curated tone marks for a few words; normalized compare avoids adding silent homograph copies.
const normalizeKey = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const curatedKeys = new Set(curated.map((w) => `${w.hanzi}|${normalizeKey(w.pinyin)}`))
const seenKeys = new Set<string>()
const out: Word[] = []
const byLevel: Record<number, Word[]> = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] }

for (const level of [1, 2, 3, 4, 5, 6, 7]) {
  const viPath = `data/generated/vi-${level}.json`
  const vi: Record<string, string> = existsSync(viPath) ? JSON.parse(readFileSync(viPath, 'utf8')) : {}
  const meaningOf = (item: { h: string; p: string; m: string }) =>
    stripPos(wordFixes[`${item.h}|${item.p}`] ?? vi[item.h] ?? viExtra[`${item.h}|${item.p}`] ?? item.m).trim()
  for (const [i, item] of (raw[String(level)] ?? []).entries()) {
    if (curatedKeys.has(`${item.h}|${normalizeKey(item.p)}`)) continue
    const key = `${item.h}|${item.p}`
    if (seenKeys.has(key)) continue
    seenKeys.add(key)
    // ponytail: no authored example sentence available; word is its own example, derived at render time instead of stored 3x per word.
    const word: Word = {
      id: `hsk${level}-${i}`,
      hanzi: item.h,
      pinyin: item.p === 'hóng-lǜdēng' ? 'hónglǜdēng' : item.p,
      meaning: meaningOf(item),
      hsk: level as HskLevel
    }
    out.push(word)
    byLevel[level].push(word)
  }
}

// Example sentences tied to the grammar rule. Keyed by the original English topic title.
const grammarExamples: Record<string, { hanzi: string; pinyin: string; meaning: string }> = {
  'Existence and location with 是': { hanzi: '他在教室里。', pinyin: 'tā zài jiàoshì lǐ.', meaning: 'Anh ấy đang ở trong lớp học.' },
  'Noun phrases as predicates in Chinese': { hanzi: '今天星期一。', pinyin: 'jīntiān xīngqīyī.', meaning: 'Hôm nay là thứ Hai.' },
  '把 and 被: Object-focused and passive sentences': { hanzi: '我把门打开了。', pinyin: 'wǒ bǎ mén dǎkāi le.', meaning: 'Tôi đã mở cửa.' },
  'The prefixes 小- and 第-': { hanzi: '小王 / 第一', pinyin: 'xiǎo Wáng / dì-yī', meaning: 'Anh Vương / thứ nhất' }
}

// ponytail: source patterns sometimes use Chinese grammar meta-terms; swap them for Vietnamese equivalents so learners can read the formula.
const grammarTerms: Record<string, string> = {
  '主语': 'chủ ngữ', '谓语': 'vị ngữ', '宾语': 'tân ngữ', '动词': 'động từ',
  '形容词': 'tính từ', '名词': 'danh từ', '量词': 'lượng từ', '介词': 'giới từ',
  '数词': 'số từ', '副词': 'phó từ', '时间': 'thời gian', '地点': 'nơi chốn',
  '补语': 'bổ ngữ', '代词': 'đại từ', '短语': 'cụm từ', '结构': 'cấu trúc'
}
const translatePattern = (pattern: string) => pattern.replace(/主语|谓语|宾语|动词|形容词|名词|量词|介词|数词|副词|时间|地点|补语|代词|短语|结构/g, (term) => grammarTerms[term])
const grammarTitles = JSON.parse(readFileSync('data/generated/grammar-titles-all.json', 'utf8')) as Record<string, string[]>
const grammarAdvancedPath = 'data/generated/grammar-vi-5-9.json'
const grammarAdvanced: Record<string, { title: string; explain: string; pattern: string }> = existsSync(grammarAdvancedPath)
  ? JSON.parse(readFileSync(grammarAdvancedPath, 'utf8')) : {}
const grammar: { id: string; title: string; pattern: string; explanation: string; examples: { hanzi: string; pinyin: string; meaning: string }[]; hsk: HskLevel }[] = []
for (const level of [1, 2, 3, 4, 5, 6, 7]) {
  const path = `data/generated/grammar-vi-${level}.json`
  const vi: Record<string, { title: string; explain: string; pattern: string }> = existsSync(path)
    ? JSON.parse(readFileSync(path, 'utf8'))
    : level >= 5 ? grammarAdvanced : {}
  for (const [i, title] of (grammarTitles[level === 7 ? '7–9' : String(level)] ?? []).entries()) {
    const g = vi[title]
    grammar.push({
      id: `gg${level}-${i}`,
      title: g?.title ?? title,
      pattern: translatePattern(g?.pattern ?? ''),
      explanation: g?.explain ?? title,
      examples: grammarExamples[title] ? [grammarExamples[title]] : [],
      hsk: level as HskLevel
    })
  }
}

// Generate 10 lessons per level × 5 vocabulary and 4 grammar exercises.
const lessons: { id: string; title: string; hsk: HskLevel; grammarIds: string[]; exercises: Exercise[] }[] = []
const distractors = [...new Set(out.map((w) => w.meaning))]

function pickDistinct(pool: string[], excluded: string[], offset: number, count: number): string[] {
  // ponytail: avoid options that merely repeat part of the answer; partial senses would mark correct answers wrong.
  const overlap = (a: string, b: string) => {
    const x = a.toLowerCase(); const y = b.toLowerCase()
    return x === y || x.includes(y) || y.includes(x)
  }
  const candidates = pool.filter((s) => !excluded.some((e) => overlap(s, e)))
  const picked: string[] = []
  for (let k = 0; k < candidates.length && picked.length < count; k++) {
    const item = candidates[(offset + k) % candidates.length]
    if (!picked.some((p) => overlap(p, item))) picked.push(item)
  }
  return picked
}

const grammarMeanings = [...new Set(grammar.flatMap((g) => g.examples.map((e) => e.meaning)))]
const grammarPatterns = [...new Set(grammar.map((g) => g.pattern).filter(Boolean))]
const grammarExplanations = [...new Set(grammar.map((g) => g.explanation).filter(Boolean))]

for (const level of [1, 2, 3, 4, 5, 6, 7]) {
  const pool = byLevel[level]
  const levelGrammar = grammar.filter((g) => g.hsk === level)
  const pinyins = [...new Set(pool.map((w) => w.pinyin))]
  const normalizePinyin = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const stride = Math.max(1, Math.ceil(pool.length / 10))
  for (let lessonNo = 0; lessonNo < 10; lessonNo++) {
    const slice = pool.slice(lessonNo * stride, lessonNo * stride + 12)
    if (!slice.length) continue
    const vocabExercises: Exercise[] = slice.slice(0, 5).map((w, i) => {
      const others = pickDistinct(distractors, [w.meaning], lessonNo * 7 + i * 13, 2)
      if (i % 3 === 0) {
        const ambiguous = slice.filter((x) => x.hanzi === w.hanzi).length > 1
        return { id: `g${level}-${lessonNo}-${i}`, type: 'choice', prompt: `「${w.hanzi}」${ambiguous ? ` (${w.pinyin})` : ''} nghĩa là gì?`, wordId: w.id, options: [w.meaning, ...others], answer: w.meaning }
      }
      if (i % 3 === 1) {
        const distinct: string[] = []
        for (const p of pickDistinct(pinyins, [w.pinyin], i * 3, 12)) {
          const key = normalizePinyin(p)
          if (key === normalizePinyin(w.pinyin) || distinct.some((d) => normalizePinyin(d) === key)) continue
          distinct.push(p)
          if (distinct.length === 2) break
        }
        return { id: `g${level}-${lessonNo}-${i}`, type: 'pinyin', prompt: `Chọn pinyin đúng cho ${w.hanzi}`, wordId: w.id, options: [w.pinyin, ...distinct], answer: w.pinyin }
      }
      return { id: `g${level}-${lessonNo}-${i}`, type: 'listen', prompt: 'Nghe và chọn nghĩa đúng cho từ bạn nghe được', wordId: w.id, options: [w.meaning, ...others], answer: w.meaning }
    })
    const points = [0, 1].map((j) => levelGrammar[Math.floor((lessonNo * levelGrammar.length) / 10) + j]).filter(Boolean)
    const grammarExercises: Exercise[] = points.flatMap((g, j) => {
      const items: Exercise[] = []
      const example = g.examples[0]
      if (example) items.push({
        id: `gg${level}-${lessonNo}-${j}-m`, type: 'grammar', grammarId: g.id,
        prompt: `Chọn nghĩa đúng cho câu 「${example.hanzi}」`,
        options: [example.meaning, ...pickDistinct(grammarMeanings, [example.meaning], lessonNo * 5 + j * 7, 2)].sort(),
        answer: example.meaning, explanation: `${g.title}. ${g.explanation}`
      })
      if (g.pattern) items.push({
        id: `gg${level}-${lessonNo}-${j}-p`, type: 'grammar', grammarId: g.id,
        prompt: `Chọn nghĩa đúng của mẫu 「${g.pattern}」`,
        options: [g.explanation, ...pickDistinct(grammarExplanations, [g.explanation], lessonNo * 3 + j * 5, 2)].sort(),
        answer: g.explanation
      })
      if (!items.length) items.push({
        id: `gg${level}-${lessonNo}-${j}-e`, type: 'grammar', grammarId: g.id,
        prompt: `Chọn giải thích đúng cho 「${g.title}」`,
        options: [g.explanation, ...pickDistinct(grammarExplanations, [g.explanation], lessonNo * 3 + j * 5, 2)].sort(),
        answer: g.explanation
      })
      return items
    })
    lessons.push({
      id: `lesson-hsk${level}-${lessonNo + 1}`,
      title: `${level === 7 ? 'HSK 7-9' : `HSK ${level}`} · Tuần ${lessonNo + 1}`,
      hsk: level as HskLevel,
      grammarIds: points.map((g) => g.id),
      exercises: [...vocabExercises, ...grammarExercises]
    })
  }
}

// ponytail: pack repeated field names and long ids into index references (~30% smaller transfer); decoded once in src/data/all.ts. Upgrade to per-level chunks only if startup needs it.
const wordIndex = new Map(out.map((w, i) => [w.id, i]))
const grammarIndex = new Map(grammar.map((g, i) => [g.id, i]))
const packed = {
  w: out.map((w) => [w.id, w.hanzi, w.pinyin, w.meaning, w.hsk]),
  g: grammar.map((g) => [g.id, g.title, g.pattern, g.explanation, g.examples.map((e) => [e.hanzi, e.pinyin, e.meaning]), g.hsk]),
  l: lessons.map((l) => [l.id, l.title, l.hsk, (l.grammarIds ?? []).map((id) => grammarIndex.get(id)),
    l.exercises.map((e) => [e.id, e.type, e.prompt, e.wordId ? wordIndex.get(e.wordId) : e.grammarId ? -(grammarIndex.get(e.grammarId)! + 2) : -1, e.options, e.answer, e.explanation ?? null])])
}
writeFileSync('src/data/hsk-generated.json', JSON.stringify(packed))
console.log(`Generated ${out.length} words, ${lessons.length} lessons, ${grammar.length} grammar points.`)
