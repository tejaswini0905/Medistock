import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <nav className="bg-gray-800 text-white px-4 py-2 flex gap-4">
      <Link to="/">Dashboard</Link>
      <Link to="/medicines">Medicines</Link>
      <Link to="/alerts">Expiry Alerts</Link>
      <Link to="/shortage">Shortage</Link>
    </nav>
  )
}
