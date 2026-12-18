import type { CalendarEvent } from '#/data/loaders/calendar-events'
import { formatEventDate } from '#/lib/format-event-date'
import styles from './next-event.module.css'

export default function NextEvent({
  event,
  featured,
}: {
  event: CalendarEvent
  featured: boolean
}) {
  const showDescription =
    event.description && event.description.length > 0 && featured
  return (
    <div className={`${styles.nextEvent} ${featured && styles.featuredEvent}`}>
      <div className={styles.eventHeader}>
        <h2 className={styles.date}>
          {formatEventDate(event.start.dateTime ?? event.start.date)}
        </h2>
        <span className={styles.summary}>{event.summary}</span>
        {event.start.dateTime && (
          <span className={styles.time}>
            Klokken{' '}
            {new Date(event.start.dateTime).toLocaleTimeString('nb-NO', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        )}
      </div>
      {showDescription && (
        <p className={styles.description}>{event.description}</p>
      )}
      {event.location && (
        <span className={styles.location}>
          <strong>Sted:</strong> {event.location}
        </span>
      )}
    </div>
  )
}
