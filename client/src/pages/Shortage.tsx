import { useEffect, useState } from 'react'
import axios from 'axios'
import Nav from '../components/Nav'

export default function Shortage() {
  const [items, setItems] = useState<any[]>([])
  const [err, setErr] = useState('')

  useEffect(() => {
    async function fetchData() {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get('http://localhost:5000/api/alerts/shortage', {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        })
        setItems(res.data)
      } catch (e: any) {
        setErr(e?.response?.data?.message || 'Failed to load shortages')
      }
    }
    fetchData()
  }, [])

  return (
    <div>
      <Nav />
      <div className="p-4">
        <h1 className="text-2xl font-semibold mb-4">Shortage Predictions</h1>
        {err && <div className="text-red-600">{err}</div>}
        <div className="space-y-2">
          {items.map((s) => (
            <div key={s.medicine.id} className="bg-white p-3 rounded shadow flex justify-between">
              <div>
                <div className="font-medium">{s.medicine.name} ({s.medicine.drugCode})</div>
                <div className="text-sm text-gray-500">Projected remaining: {s.projectedRemaining}</div>
              </div>
              <div className={s.shortage ? 'text-red-600' : 'text-green-600'}>
                {s.shortage ? `Reorder: ${s.reorderSuggestion}` : 'OK'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
