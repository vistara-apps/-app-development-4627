import React from 'react'
import { useClub } from '../context/ClubContext'
import Card from '../components/Card'

const Players = () => {
  const { players } = useClub()
  
  return (
    <div className="section-padding animate-fade-in">
      <div className="container">
        <h1 className="text-4xl font-bold text-textPrimary mb-8">Naši hráči</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <Card key={player.playerId} variant="player">
              <div className="p-6">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-3xl font-bold text-textPrimary">
                    {player.jerseyNumber}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-textPrimary mb-2">
                  {player.name}
                </h2>
                <p className="text-accent font-medium mb-3">{player.position}</p>
                <p className="text-textSecondary text-sm leading-relaxed">
                  {player.bio}
                </p>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-semibold text-textPrimary mb-4">
            Chcete se k nám přidat?
          </h2>
          <p className="text-textSecondary mb-6">
            Hledáme nové talenty! Kontaktujte nás a přijďte na trénink.
          </p>
          <a 
            href="/join-us" 
            className="inline-flex items-center px-6 py-3 bg-accent text-bg font-medium rounded-md hover:bg-green-400 transition-colors"
          >
            Přidej se k týmu
          </a>
        </div>
      </div>
    </div>
  )
}

export default Players