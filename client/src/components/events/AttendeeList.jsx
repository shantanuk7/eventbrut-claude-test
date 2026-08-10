export default function AttendeeList({ attendees }) {
  if (attendees.length === 0) {
    return <p className="font-bold">No attendees yet.</p>
  }

  return (
    <ul className="space-y-2">
      {attendees.map((a) => (
        <li key={a.registrationId} className="border-2 border-brutal-black p-2 font-bold">
          {a.customer.username}
        </li>
      ))}
    </ul>
  )
}
