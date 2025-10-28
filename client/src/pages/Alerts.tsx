import { useEffect, useState } from 'react'
import axios from 'axios'
import Nav from '../components/Nav'

export default function Alerts() {
  const [items, setItems] = useState<any[]>([])
  const [err, setErr] = useState('')

  useEffect(() => {
    async function fetchData() {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get('http://localhost:5000/api/alerts/expiring', {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        })
        setItems(res.data)
      } catch (e: any) {
        setErr(e?.response?.data?.message || 'Failed to load alerts')
      }
    }
    fetchData()
  }, [])

  return (
    <div>
      <Nav />
      <div className="p-4">
        <h1 className="text-2xl font-semibold mb-4">Expiry Alerts</h1>
        {err && <div className="text-red-600">{err}</div>}
        <ul className="space-y-2">
          {items.map((m) => (
            <li key={m._id} className="p-3 rounded shadow bg-white flex justify-between items-center">
              <div>
                <div className="font-medium">{m.name} ({m.drugCode})</div>
                <div className="text-sm text-gray-500">Expiry: {new Date(m.expDate).toLocaleDateString()}</div>
              </div>
              <div className={`w-3 h-3 rounded-full ${m.status==='red'?'bg-red-600':m.status==='orange'?'bg-orange-500':'bg-green-600'}`}></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
