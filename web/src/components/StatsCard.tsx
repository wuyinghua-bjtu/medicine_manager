import { ProgressBar, Card } from 'antd-mobile'
import { useMedicineStore } from '../store/medicine'
import styles from './StatsCard.module.less'

export default function StatsCard() {
  const selectedDate = useMedicineStore((s) => s.selectedDate)
  const records = useMedicineStore((s) => s.records)
  const getRequiredForDay = useMedicineStore((s) => s.getRequiredForDay)

  const rec = records[selectedDate]
  const config = getRequiredForDay(selectedDate)

  // 药A统计 (eva)
  const aRequired = config.A.noon + config.A.evening // Or just 2, but sum is safer
  const aConsumed = rec?.A
    ? (rec.A.noon ? config.A.noon : 0) + (rec.A.evening ? config.A.evening : 0)
    : 0
  const aPercent = aRequired > 0 ? Math.round((aConsumed / aRequired) * 100) : 0

  // 药B统计
  const bRequired = config.B.morning + config.B.noon + config.B.evening
  const bConsumed = rec?.B
    ? (rec.B.morning ? config.B.morning : 0) + (rec.B.noon ? config.B.noon : 0) + (rec.B.evening ? config.B.evening : 0)
    : 0
  const bPercent = bRequired > 0 ? Math.round((bConsumed / bRequired) * 100) : 0

  return (
    <Card style={{ margin: 12 }} title="今日统计" className={styles.statsCard}>
      <div className={styles.medicineSection}>
        <div className={styles.medicineHeader}>
          <span className={styles.medicineName}>{config.A.name}</span>
          <span className={styles.medicineStatus}>{aConsumed}/{aRequired}</span>
        </div>
        <ProgressBar percent={aPercent} style={{ '--track-width': '10px' }} />
      </div>
      <div className={styles.medicineSection}>
        <div className={styles.medicineHeader}>
          <span className={styles.medicineName}>{config.B.name}</span>
          <span className={styles.medicineStatus}>{bConsumed}/{bRequired}</span>
        </div>
        <ProgressBar percent={bPercent} style={{ '--track-width': '10px' }} />
      </div>
    </Card>
  )
}

