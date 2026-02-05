import { Card, Button, Space, Tag } from 'antd-mobile'
import { useMedicineStore } from '../store/medicine'
import styles from './MedicineItem.module.less'

type Props = {
  med: 'A' | 'B'
}

export default function MedicineItem({ med }: Props) {
  const selectedDate = useMedicineStore((s) => s.selectedDate)
  const toggle = useMedicineStore((s) => s.toggle)
  const getRequiredForDay = useMedicineStore((s) => s.getRequiredForDay)
  const records = useMedicineStore((s) => s.records)

  const required = getRequiredForDay(selectedDate)
  const rec = records[selectedDate]

  if (med === 'A') {
    const aRec = rec?.A ?? { noon: false, evening: false }
    const config = required.A

    return (
      <Card className={styles.card} title={<div>{config.name} {config.note && <Tag color='primary' fill='outline'>{config.note}</Tag>}</div>}>
        <div className={styles.row}>
          <Space>
            <Button color={aRec.noon ? 'success' : 'primary'} onClick={() => toggle('A', 'noon')}>
              中午 {aRec.noon ? `已吃` : `未吃`}
            </Button>
            <Button color={aRec.evening ? 'success' : 'primary'} onClick={() => toggle('A', 'evening')}>
              晚上 {aRec.evening ? `已吃` : `未吃`}
            </Button>
          </Space>
        </div>
      </Card>
    )
  }

  const bRec = rec?.B ?? { morning: false, noon: false, evening: false }
  const config = required.B

  return (
    <Card className={styles.card} title={<div>{config.name} {config.note && <Tag color='primary' fill='outline'>{config.note}</Tag>}</div>}>
      <div className={styles.row}>
        <Space wrap>
          {config.morning > 0 && (
            <Button color={bRec.morning ? 'success' : 'primary'} onClick={() => toggle('B', 'morning')}>
              早上 {bRec.morning ? `已吃 ${config.morning}${config.unit}` : `未吃 ${config.morning}${config.unit}`}
            </Button>
          )}
          {config.noon > 0 && (
            <Button color={bRec.noon ? 'success' : 'primary'} onClick={() => toggle('B', 'noon')}>
              中午 {bRec.noon ? `已吃 ${config.noon}${config.unit}` : `未吃 ${config.noon}${config.unit}`}
            </Button>
          )}
          {config.evening > 0 && (
            <Button color={bRec.evening ? 'success' : 'primary'} onClick={() => toggle('B', 'evening')}>
              晚上 {bRec.evening ? `已吃 ${config.evening}${config.unit}` : `未吃 ${config.evening}${config.unit}`}
            </Button>
          )}
        </Space>
      </div>
    </Card>
  )
}

