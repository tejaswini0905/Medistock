import { useEffect, useState } from 'react'
import axios from 'axios'
import Nav from '../components/Nav'

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    async function fetchStats() {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get('http://localhost:5000/api/dashboard', {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        })
        setStats(res.data)
      } catch (e: any) {
        setErr(e?.response?.data?.message || 'Failed to load dashboard')
      }
    }
    fetchStats()
  }, [])

  return (
    <div>
      <Nav />
      <div className="p-4">
        <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
        {err && <div className="text-red-600">{err}</div>}
        {stats && (
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white shadow rounded">Total: {stats.total}</div>
            <div className="p-4 bg-white shadow rounded">Expiring in 7 days: {stats.expiringIn7}</div>
            <div className="p-4 bg-white shadow rounded">Expiring in 30 days: {stats.expiringIn30}</div>
          </div>
        )}
      </div>
    </div>
  )
}
