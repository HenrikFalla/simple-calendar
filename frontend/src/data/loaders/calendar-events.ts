import { queryOptions } from '@tanstack/react-query'
import { createServerFn } from '@tanstack/react-start'

export type CalendarEvent = {
  id: string
  summary: string
  description?: string
  location?: string
  htmlLink: string
  start: {
    dateTime: string
    date?: string
  }
  end: {
    dateTime: string
    date?: string
  }
}

export const loadCalendarEvents = createServerFn({ method: 'GET' }).handler(
  async (): Promise<CalendarEvent[]> => {
    const calendarId = encodeURIComponent(process.env.GOOGLE_CALENDAR_ID!)
    const apiKey = process.env.GOOGLE_API_KEY!

    const params = new URLSearchParams({
      key: apiKey,
      timeMin: new Date().toISOString(),
      singleEvents: 'true',
      orderBy: 'startTime',
      maxResults: '15',
    })

    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events?${params}`,
    )

    if (!res.ok) {
      throw new Error(`Failed to fetch calendar events: ${res.statusText}`)
    }

    const data = await res.json()
    return data.items ?? []
  },
)

export const calendarEventsQueryOptions = () =>
  queryOptions({
    queryKey: ['calendar-events'],
    queryFn: () => loadCalendarEvents(),
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 15,
  })
