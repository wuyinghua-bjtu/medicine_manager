import dayjs from 'dayjs'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type TimeSlot = 'morning' | 'noon' | 'evening'
export type MedicineId = 'A' | 'B'

type ARecord = {
  noon: boolean
  evening: boolean
}

type BRecord = {
  morning: boolean
  noon: boolean
  evening: boolean // Keep evening in type for compatibility, but won't be used for new schedule
}

export type DayRecord = {
  A?: ARecord
  B?: BRecord
}

type RequiredForDay = {
  A: { noon: number; evening: number; note?: string }
  B: { morning: number; noon: number; evening: number; note?: string }
  total: number
}

type MedicineState = {
  selectedDate: string
  records: Record<string, DayRecord>
  setDate: (isoDate: string) => void
  toggle: (med: MedicineId, slot: TimeSlot) => void
  getRequiredForDay: (isoDate?: string) => RequiredForDay
  getConsumedTotal: (isoDate?: string) => number
}

function todayISO() {
  return dayjs().format('YYYY-MM-DD')
}

export const useMedicineStore = create<MedicineState>()(
  persist(
    (set, get) => ({
      selectedDate: todayISO(),
      records: {},
      setDate: (isoDate) => set({ selectedDate: isoDate }),
      toggle: (med, slot) => {
        const date = get().selectedDate
        const records = { ...get().records }

        if (!records[date]) records[date] = {}

        if (med === 'B') {
          const prev: BRecord = records[date].B ?? {
            morning: false,
            noon: false,
            evening: false,
          }
          const next: BRecord = { ...prev, [slot]: !prev[slot as keyof BRecord] as boolean }
          records[date].B = next
          set({ records })
          return
        }

        // Medicine A (eva)
        const prevA: ARecord = records[date].A ?? { noon: false, evening: false }
        const nextA: ARecord = { ...prevA, [slot]: !prevA[slot as keyof ARecord] as boolean }
        records[date].A = nextA
        set({ records })
      },
      getRequiredForDay: (isoDate) => {
        // Eva: 每天2次 中晚 每餐吃一颗 => total 2
        // Carvedilol: 每天2次 早中 每餐吃半颗 => total 1
        const A = { noon: 1, evening: 1, note: '每天2次（中+晚），每次1颗' }
        const B = { morning: 0.5, noon: 0.5, evening: 0, note: '每天2次（早+中），每次半颗' }
        const total = (A.noon + A.evening) + (B.morning + B.noon + B.evening)
        return { A, B, total }
      },
      getConsumedTotal: (isoDate) => {
        const date = isoDate ?? get().selectedDate
        const rec = get().records[date]
        if (!rec) return 0
        let sum = 0
        if (rec.A) sum += (rec.A.noon ? 1 : 0) + (rec.A.evening ? 1 : 0)
        // B is 0.5 per dose
        if (rec.B) sum += (rec.B.morning ? 0.5 : 0) + (rec.B.noon ? 0.5 : 0)
        return sum
      },
    }),
    {
      name: 'medicine-store',
      version: 2, // Bump version to clear potential old incompatible state if any, though types are compatible-ish
      partialize: (state) => ({ records: state.records }),
    }
  )
)

