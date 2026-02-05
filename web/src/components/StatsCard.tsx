import { ProgressBar, Card } from 'antd-mobile'
import { useMedicineStore } from '../store/medicine'
import styles from './StatsCard.module.less'

export default function StatsCard() {
  const selectedDate = useMedicineStore((s) => s.selectedDate)
  const records = useMedicineStore((s) => s.records)

  const rec = records[selectedDate]

  // 药A统计 (eva) - 每天2次
  const aRequired = 2
  const aConsumed = rec?.A
    ? (rec.A.noon ? 1 : 0) + (rec.A.evening ? 1 : 0)
    : 0
  const aPercent = Math.round((aConsumed / aRequired) * 100)

  // 药B统计 (卡维地洛片) - 每天2次, 每次0.5, 总量 1
  const bRequired = 1
  const bConsumed = rec?.B
    ? (rec.B.morning ? 0.5 : 0) + (rec.B.noon ? 0.5 : 0)
    : 0
  const bPercent = Math.round((bConsumed / bRequired) * 100)

  return (
    <Card style={{ margin: 12 }} title="今日统计" className={styles.statsCard}>
      <div className={styles.medicineSection}>
        <div className={styles.medicineHeader}>
          <span className={styles.medicineName}>eva</span>
          <span className={styles.medicineStatus}>{aConsumed}/{aRequired}</span>
        </div>
        <ProgressBar percent={aPercent} style={{ '--track-width': '10px' }} />
      </div>
      <div className={styles.medicineSection}>
        <div className={styles.medicineHeader}>
          <span className={styles.medicineName}>卡维地洛片</span>
          <span className={styles.medicineStatus}>{bConsumed}/{bRequired}</span>
        </div>
        <ProgressBar percent={bPercent} style={{ '--track-width': '10px' }} />
      </div>
    </Card>
  )
}

