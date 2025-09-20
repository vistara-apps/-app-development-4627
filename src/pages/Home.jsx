import React from 'react'
import { Link } from 'react-router-dom'
import { useClub } from '../context/ClubContext'
import { Calendar, Users, Trophy, Star } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'

const Home = () => {
  const { club, news, events, sponsors } = useClub()
  
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/20 to-accent/20 py-20">
        <div className="container text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-textPrimary mb-6">
            {club.clubName}
          </h1>
          <p className="text-xl text-textSecondary mb-8 max-w-3xl mx-auto">
            {club.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/join-us">
              <Button variant="accent" size="lg">
                Přidej se k nám
              </Button>
            </Link>
            <Link to="/fan-feed">
              <Button variant="secondary" size="lg">
                Fan Zone
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="section-padding bg-surface/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-textPrimary">15+</h3>
              <p className="text-textSecondary">Let tradice</p>
            </div>
            <div className="text-center">
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-bg" />
              </div>
              <h3 className="text-2xl font-bold text-textPrimary">50+</h3>
              <p className="text-textSecondary">Aktivních členů</p>
            </div>
            <div className="text-center">
              <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-textPrimary">20+</h3>
              <p className="text-textSecondary">Zápasů ročně</p>
            </div>
            <div className="text-center">
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Star className="w-8 h-8 text-bg" />
              </div>
              <h3 className="text-2xl font-bold text-textPrimary">5</h3>
              <p className="text-textSecondary">Trofejí</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="section-padding">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-semibold text-textPrimary">Nejnovější novinky</h2>
            <Link to="/news">
              <Button variant="ghost">Zobrazit vše</Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.slice(0, 3).map((article) => (
              <Card key={article.newsItemId} variant="news">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-textSecondary">Foto není k dispozici</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-textPrimary mb-2">
                    {article.title}
                  </h3>
                  <p className="text-textSecondary mb-4">
                    {article.content.substring(0, 100)}...
                  </p>
                  <p className="text-sm text-textSecondary">
                    {new Date(article.publishDate).toLocaleDateString('cs-CZ')}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-padding bg-surface/30">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-semibold text-textPrimary">Nadcházející akce</h2>
            <Link to="/schedule">
              <Button variant="ghost">Celý rozpis</Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.slice(0, 3).map((event) => (
              <Card key={event.eventId}>
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <Calendar className="w-5 h-5 text-accent mr-2" />
                    <span className="text-textSecondary">
                      {new Date(event.dateTime).toLocaleDateString('cs-CZ')}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-textPrimary mb-2">
                    {event.title}
                  </h3>
                  <p className="text-textSecondary mb-2">{event.location}</p>
                  <p className="text-textSecondary text-sm">{event.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors Preview */}
      <section className="section-padding">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-semibold text-textPrimary">Naši partneři</h2>
            <Link to="/sponsors">
              <Button variant="ghost">Všichni partneři</Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {sponsors.slice(0, 2).map((sponsor) => (
              <Card key={sponsor.sponsorId} variant="sponsor">
                <div className="text-center">
                  <div className="h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-md flex items-center justify-center mb-4">
                    <span className="text-textSecondary">Logo {sponsor.name}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-textPrimary mb-2">
                    {sponsor.name}
                  </h3>
                  <p className="text-textSecondary text-sm">
                    {sponsor.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home