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
    const needNote = required.A.note

    return (
      <Card className={styles.card} title={<div>eva {needNote && <Tag color='primary' fill='outline'>{needNote}</Tag>}</div>}>
        <div className={styles.row}>
          <Space>
            <Button color={aRec.noon ? 'success' : 'primary'} onClick={() => toggle('A', 'noon')}>
              中午 {aRec.noon ? '已吃' : '未吃'}
            </Button>
            <Button color={aRec.evening ? 'success' : 'primary'} onClick={() => toggle('A', 'evening')}>
              晚上 {aRec.evening ? '已吃' : '未吃'}
            </Button>
          </Space>
        </div>
      </Card>
    )
  }

  const bRec = rec?.B ?? { morning: false, noon: false, evening: false }
  const bNote = required.B.note
  return (
    <Card className={styles.card} title={<div>卡维地洛片 {bNote && <Tag color='primary' fill='outline'>{bNote}</Tag>}</div>}>
      <div className={styles.row}>
        <Space wrap>
          <Button color={bRec.morning ? 'success' : 'primary'} onClick={() => toggle('B', 'morning')}>
            早上 {bRec.morning ? '已吃 0.5颗' : '未吃 0.5颗'}
          </Button>
          <Button color={bRec.noon ? 'success' : 'primary'} onClick={() => toggle('B', 'noon')}>
            中午 {bRec.noon ? '已吃 0.5颗' : '未吃 0.5颗'}
          </Button>
        </Space>
      </div>
    </Card>
  )
}

