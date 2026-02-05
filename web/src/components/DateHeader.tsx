import { Button, Space } from 'antd-mobile'
import dayjs from 'dayjs'
import { useMedicineStore } from '../store/medicine'
import styles from './DateHeader.module.less'

export default function DateHeader() {
  const selectedDate = useMedicineStore((s) => s.selectedDate)
  const setDate = useMedicineStore((s) => s.setDate)

  const d = dayjs(selectedDate)

  const prev = () => setDate(d.subtract(1, 'day').format('YYYY-MM-DD'))
  const next = () => setDate(d.add(1, 'day').format('YYYY-MM-DD'))
  const today = () => setDate(dayjs().format('YYYY-MM-DD'))

  const weekday = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.day()]

  return (
    <div className={styles.dateNav}>
      <Space>
        <Button size="small" onClick={prev}>←</Button>
        <Button size="small" onClick={today}>今天</Button>
        <Button size="small" onClick={next}>→</Button>
      </Space>
      <div className={styles.dateInfo}>
        <div className={styles.dateMain}>{d.format('MM月DD日')}</div>
        <div className={styles.dateWeek}>{weekday}</div>
      </div>
    </div>
  )
}

