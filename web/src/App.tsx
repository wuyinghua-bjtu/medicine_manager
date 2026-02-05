import './index.css'
import DateHeader from './components/DateHeader'
import StatsCard from './components/StatsCard'
import MedicineItem from './components/MedicineItem'

function App() {
  return (
    <div style={{ maxWidth: 600, margin: '0 auto', paddingBottom: '40px' }}>
      <DateHeader />
      <StatsCard />
      <MedicineItem med="A" />
      <MedicineItem med="B" />
    </div>
  )
}

export default App
