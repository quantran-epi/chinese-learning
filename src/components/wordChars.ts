export const hanChars = (s: string) => Array.from(s).filter((c) => /\p{Script=Han}/u.test(c))
