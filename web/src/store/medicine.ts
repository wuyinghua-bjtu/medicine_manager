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
  evening: boolean 
}

export type DayRecord = {
  A?: ARecord
  B?: BRecord
}

export type MedConfig = {
  name: string
  morning: number // A doesn't use morning, but for consistency we can keep structure or just make it optional. Let's make it consistent for B.
  noon: number
  evening: number
  unit: string
  note?: string
}

type RequiredForDay = {
  A: MedConfig
  B: MedConfig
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

const CHANGE_DATE_B = '2026-02-05'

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
        const date = isoDate ?? get().selectedDate
        
        // Eva: Always same for now (based on recent change)
        const A: MedConfig = { 
          name: 'eva',
          morning: 0,
          noon: 1, 
          evening: 1, 
          unit: '颗',
          note: '每天2次（中+晚），每次1颗' 
        }

        // Carvedilol vs Niacinamide logic
        const isOldB = dayjs(date).isBefore(CHANGE_DATE_B, 'day')
        let B: MedConfig
        if (isOldB) {
            B = {
                name: '烟酰胺',
                morning: 4,
                noon: 4,
                evening: 4,
                unit: '颗',
                note: '每次4颗，每天3次'
            }
        } else {
            B = {
                name: '卡维地洛片',
                morning: 0.5,
                noon: 0.5,
                evening: 0,
                unit: '颗',
                note: '每天2次（早+中），每次半颗'
            }
        }
        
        const total = (A.noon + A.evening) + (B.morning + B.noon + B.evening)
        return { A, B, total }
      },
      getConsumedTotal: (isoDate) => {
        const date = isoDate ?? get().selectedDate
        const rec = get().records[date]
        if (!rec) return 0
        
        const { A: reqA, B: reqB } = get().getRequiredForDay(date)

        let sum = 0
        if (rec.A) sum += (rec.A.noon ? reqA.noon : 0) + (rec.A.evening ? reqA.evening : 0)
        
        if (rec.B) sum += (rec.B.morning ? reqB.morning : 0) + (rec.B.noon ? reqB.noon : 0) + (rec.B.evening ? reqB.evening : 0)
        
        return sum
      },
    }),
    {
      name: 'medicine-store',
      version: 2, 
      partialize: (state) => ({ records: state.records }),
    }
  )
)

