export type Block = { t: 'p'; text: string } | { t: 'code'; text: string } | { t: 'h'; text: string }
export type TestCase = { label: string; stdin?: string; call?: string; expected: string; hidden?: boolean }
export type Exercise = {
  id: string; title: string; type: 'code' | 'mcq' | 'predict'; difficulty: 'Beginner' | 'Easy' | 'Intermediate' | 'Advanced'
  prompt: string; starter?: string; hints: string[]; tests?: TestCase[]
  choices?: string[]; answer?: number; explanation?: string
  simulated?: boolean
}
export type Lesson = { id: string; title: string; minutes: number; objectives: string[]; content: Block[]; exercises: Exercise[]; sample: boolean; simulated?: boolean }
export type Module = { id: string; title: string; lessons: Lesson[] }
export type Stage = { id: string; n: number; title: string; summary: string; criteria: string; modules: Module[] }
