import { useEffect, useState } from 'react'
import axios from 'axios'
import Nav from '../components/Nav'

export default function Medicines() {
  const [data, setData] = useState<any[]>([])
  const [err, setErr] = useState('')

  useEffect(() => {
    async function fetchAll() {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get('http://localhost:5000/api/medicines', {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        })
        setData(res.data.items)
      } catch (e: any) {
        setErr(e?.response?.data?.message || 'Failed to load medicines')
      }
    }
    fetchAll()
  }, [])

  return (
    <div>
      <Nav />
      <div className="p-4">
        <h1 className="text-2xl font-semibold mb-4">Medicines</h1>
        {err && <div className="text-red-600">{err}</div>}
        <div className="overflow-auto bg-white shadow rounded">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-2">Name</th>
                <th className="text-left p-2">Drug Code</th>
                <th className="text-left p-2">Batch</th>
                <th className="text-left p-2">Qty</th>
                <th className="text-left p-2">Expiry</th>
              </tr>
            </thead>
            <tbody>
              {data.map((m) => (
                <tr key={m._id} className="border-t">
                  <td className="p-2">{m.name}</td>
                  <td className="p-2">{m.drugCode}</td>
                  <td className="p-2">{m.batchId}</td>
                  <td className="p-2">{m.quantity}</td>
                  <td className="p-2">{new Date(m.expDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
