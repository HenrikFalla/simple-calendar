import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { calendarEventsQueryOptions } from '@/data/loaders/calendar-events'

export const Route = createFileRoute('/')({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(calendarEventsQueryOptions()),
  component: Home,
})

function Home() {
  const { data: events } = useSuspenseQuery(calendarEventsQueryOptions())
  console.log(events)

  return (
    <div>
      <h1>Upcoming Events</h1>
      <ul>
        {events.map((event) => (
          <li key={event.id}>
            <strong>{event.summary}</strong> —{' '}
            {event.start.dateTime ?? event.start.date}
          </li>
        ))}
      </ul>
    </div>
  )
}
