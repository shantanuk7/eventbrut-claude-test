import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md space-y-4 p-8 text-center">
      <h1 className="text-4xl font-bold uppercase">404</h1>
      <p className="font-bold">This page doesn't exist.</p>
      <Link to="/">
        <Button>Back to Events</Button>
      </Link>
    </div>
  )
}
