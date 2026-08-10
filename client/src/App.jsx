import { Route, Routes } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import ProtectedRoute from './components/layout/ProtectedRoute'
import { useAuth } from './hooks/useAuth'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import EventListPage from './pages/EventListPage'
import EventDetailPage from './pages/EventDetailPage'
import EventFormPage from './pages/EventFormPage'
import ManagerDashboardPage from './pages/ManagerDashboardPage'
import MyRegistrationsPage from './pages/MyRegistrationsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  const { user, loading } = useAuth()

  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={loading ? null : user ? <EventListPage /> : <LandingPage />}
        />
        <Route path="/events/:id" element={<EventDetailPage />} />

        <Route element={<ProtectedRoute role="MANAGER" />}>
          <Route path="/events/new" element={<EventFormPage />} />
          <Route path="/events/:id/edit" element={<EventFormPage />} />
          <Route path="/dashboard" element={<ManagerDashboardPage />} />
        </Route>

        <Route element={<ProtectedRoute role="CUSTOMER" />}>
          <Route path="/my-registrations" element={<MyRegistrationsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App
