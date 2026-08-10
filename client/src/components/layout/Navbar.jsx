import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import Button from '../ui/Button'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <nav className="flex items-center justify-between border-b-4 border-brutal-black bg-brutal-white px-6 py-4">
      <Link to="/" className="text-2xl font-bold uppercase">
        EventBrut
      </Link>
      <div className="flex items-center gap-4">
        {user && (
          <Link to="/" className="text-sm font-bold uppercase hover:underline">
            Events
          </Link>
        )}
        {user?.role === 'CUSTOMER' && (
          <Link to="/my-registrations" className="text-sm font-bold uppercase hover:underline">
            My Registrations
          </Link>
        )}
        {user?.role === 'MANAGER' && (
          <Link to="/dashboard" className="text-sm font-bold uppercase hover:underline">
            Dashboard
          </Link>
        )}
        {user ? (
          <Button variant="secondary" className="px-3 py-1 text-sm" onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <>
            <Link to="/login">
              <Button variant="secondary" className="px-3 py-1 text-sm">
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="primary" className="px-3 py-1 text-sm">
                Sign Up
              </Button>
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
