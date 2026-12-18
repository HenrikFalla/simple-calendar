import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { calendarEventsQueryOptions } from '@/data/loaders/calendar-events'
import NextEvent from '#/components/events/next-event/next-event'
import styles from './index.module.css'
import { formatEventDate } from '#/lib/format-event-date'
import { Clock } from '#/components/clock/clock'

export const Route = createFileRoute('/')({
  loader: ({ context: { queryClient } }) =>
    queryClient.query(calendarEventsQueryOptions()),
  component: Home,
})

function Home() {
  const { data: events } = useSuspenseQuery(calendarEventsQueryOptions())
  // console.log(events)

  return (
    <div className={styles.home}>
      <div className={styles.header}>
        {formatEventDate(new Date())}
        <span>
          Klokken: <Clock />
        </span>
      </div>
      <div className={styles.mainArea}>
        <div className={styles.featuredEventContainer}>
          <NextEvent event={events[0]!} featured={true} />
        </div>
        <div className={styles.eventsContainer}>
          {events.slice(1).map((event) => (
            <NextEvent key={event.id} event={event} featured={false} />
          ))}
        </div>
      </div>
    </div>
  )
}
