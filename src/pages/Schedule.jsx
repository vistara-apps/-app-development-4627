import React from 'react'
import { useClub } from '../context/ClubContext'
import { Calendar, MapPin, Clock } from 'lucide-react'
import Card from '../components/Card'

const Schedule = () => {
  const { events } = useClub()
  
  const formatDateTime = (dateTime) => {
    const date = new Date(dateTime)
    return {
      date: date.toLocaleDateString('cs-CZ'),
      time: date.toLocaleTimeString('cs-CZ', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }
  }
  
  return (
    <div className="section-padding animate-fade-in">
      <div className="container">
        <h1 className="text-4xl font-bold text-textPrimary mb-8">Rozpis akcí</h1>
        
        <div className="space-y-6">
          {events.map((event) => {
            const { date, time } = formatDateTime(event.dateTime)
            
            return (
              <Card key={event.eventId}>
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-textPrimary mb-2 md:mb-0">
                      {event.title}
                    </h2>
                    <div className="flex items-center space-x-4 text-textSecondary">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="text-sm">{date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span className="text-sm">{time}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    <MapPin className="w-4 h-4 text-accent mr-2" />
                    <span className="text-textSecondary">{event.location}</span>
                  </div>
                  
                  <p className="text-textSecondary leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
        
        <div className="mt-12 bg-surface/50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold text-textPrimary mb-4">
            Pravidelné tréninky
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-textSecondary">
            <div>
              <h3 className="font-semibold text-textPrimary mb-2">Pondělí</h3>
              <p>18:00 - 20:00</p>
              <p className="text-sm">Tréninková hala</p>
            </div>
            <div>
              <h3 className="font-semibold text-textPrimary mb-2">Středa</h3>
              <p>17:00 - 19:00</p>
              <p className="text-sm">Mládež</p>
            </div>
            <div>
              <h3 className="font-semibold text-textPrimary mb-2">Pátek</h3>
              <p>19:00 - 21:00</p>
              <p className="text-sm">Dospělí</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Schedule