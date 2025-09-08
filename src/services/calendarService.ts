interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  location?: string;
  attendees: EventAttendee[];
  organizerId: string;
  calendarId: string;
  isRecurring: boolean;
  recurrenceRule?: string;
  reminders: EventReminder[];
  meetingLink?: string;
  createdAt: string;
  updatedAt: string;
}

interface EventAttendee {
  userId: string;
  email: string;
  status: 'pending' | 'accepted' | 'declined' | 'tentative';
}

interface EventReminder {
  type: 'email' | 'popup';
  minutes: number;
}

interface CreateEventData {
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  location?: string;
  attendees?: string[];
  calendarId?: string;
  isRecurring?: boolean;
  recurrenceRule?: string;
  reminders?: EventReminder[];
}

class CalendarService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

  async getEvents(startDate?: string, endDate?: string): Promise<CalendarEvent[]> {
    let url = `${this.baseUrl}/calendar/events`;
    const params = new URLSearchParams();
    
    if (startDate) params.append('start', startDate);
    if (endDate) params.append('end', endDate);
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch events');
    return response.json();
  }

  async getEvent(eventId: string): Promise<CalendarEvent> {
    const response = await fetch(`${this.baseUrl}/calendar/events/${eventId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch event');
    return response.json();
  }

  async createEvent(eventData: CreateEventData): Promise<CalendarEvent> {
    const response = await fetch(`${this.baseUrl}/calendar/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify(eventData)
    });

    if (!response.ok) throw new Error('Failed to create event');
    return response.json();
  }

  async updateEvent(eventId: string, eventData: Partial<CreateEventData>): Promise<CalendarEvent> {
    const response = await fetch(`${this.baseUrl}/calendar/events/${eventId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify(eventData)
    });

    if (!response.ok) throw new Error('Failed to update event');
    return response.json();
  }

  async deleteEvent(eventId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/calendar/events/${eventId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to delete event');
  }

  async respondToEvent(eventId: string, status: 'accepted' | 'declined' | 'tentative'): Promise<void> {
    const response = await fetch(`${this.baseUrl}/calendar/events/${eventId}/respond`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({ status })
    });

    if (!response.ok) throw new Error('Failed to respond to event');
  }

  async getCalendars(): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/calendar/calendars`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch calendars');
    return response.json();
  }

  async createCalendar(name: string, color: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/calendar/calendars`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({ name, color })
    });

    if (!response.ok) throw new Error('Failed to create calendar');
    return response.json();
  }

  async generateMeetingLink(eventId: string): Promise<string> {
    const response = await fetch(`${this.baseUrl}/calendar/events/${eventId}/meeting-link`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to generate meeting link');
    const data = await response.json();
    return data.meetingLink;
  }

  async findAvailableTime(attendees: string[], duration: number, startDate: string, endDate: string): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/calendar/find-time`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({
        attendees,
        duration,
        startDate,
        endDate
      })
    });

    if (!response.ok) throw new Error('Failed to find available time');
    return response.json();
  }

  // Recurring events
  async createRecurringEvent(eventData: CreateEventData & { recurrenceRule: string }): Promise<CalendarEvent[]> {
    const response = await fetch(`${this.baseUrl}/calendar/events/recurring`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify(eventData)
    });

    if (!response.ok) throw new Error('Failed to create recurring event');
    return response.json();
  }

  // Import/Export
  async exportCalendar(calendarId: string, format: 'ics' | 'csv'): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/calendar/calendars/${calendarId}/export?format=${format}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    });

    if (!response.ok) throw new Error('Failed to export calendar');
    return response.blob();
  }

  async importCalendar(file: File): Promise<any> {
    const formData = new FormData();
    formData.append('calendar', file);

    const response = await fetch(`${this.baseUrl}/calendar/import`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: formData
    });

    if (!response.ok) throw new Error('Failed to import calendar');
    return response.json();
  }
}

export const calendarService = new CalendarService();