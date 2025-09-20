import React, { createContext, useContext, useState } from 'react'

const ClubContext = createContext()

export const useClub = () => {
  const context = useContext(ClubContext)
  if (!context) {
    throw new Error('useClub must be used within a ClubProvider')
  }
  return context
}

export const ClubProvider = ({ children }) => {
  const [club] = useState({
    clubName: "Nohejbal Klub Opava",
    description: "Premier nohejbal club in Opava, Czech Republic. We've been serving our community with excellent training and competitive play since 1995.",
    logoUrl: "/logo.png",
    contactEmail: "info@nohejbalopava.cz",
    websiteUrl: "https://nohejbalopava.cz"
  })

  const [players] = useState([
    {
      playerId: 1,
      name: "Jan Novák",
      position: "Útočník",
      jerseyNumber: 10,
      bio: "Zkušený hráč s více než 15 lety zkušeností. Kapitán týmu.",
      imageUrl: "/players/jan-novak.jpg"
    },
    {
      playerId: 2,
      name: "Petr Svoboda",
      position: "Obránce",
      jerseyNumber: 5,
      bio: "Spolehlivý obránce s výbornou technikou.",
      imageUrl: "/players/petr-svoboda.jpg"
    },
    {
      playerId: 3,
      name: "Tomáš Černý",
      position: "Brankář",
      jerseyNumber: 1,
      bio: "Mladý perspektivní brankář s rychlými reflexy.",
      imageUrl: "/players/tomas-cerny.jpg"
    }
  ])

  const [news] = useState([
    {
      newsItemId: 1,
      title: "Vítězství v krajském přeboru",
      content: "Náš tým dosáhl skvělého výsledku v posledním zápase krajského přeboru...",
      imageUrl: "/news/victory.jpg",
      publishDate: "2024-01-15"
    },
    {
      newsItemId: 2,
      title: "Nová tréninková hala",
      content: "Od příštího měsíce budeme mít k dispozici novou moderní tréningovou halu...",
      imageUrl: "/news/new-hall.jpg",
      publishDate: "2024-01-10"
    },
    {
      newsItemId: 3,
      title: "Registrace nových členů",
      content: "Otevíráme registraci pro nové členy klubu. Přijďte si vyzkoušet nohejbal...",
      imageUrl: "/news/registration.jpg",
      publishDate: "2024-01-05"
    }
  ])

  const [events] = useState([
    {
      eventId: 1,
      title: "Domácí zápas vs. Ostrava",
      dateTime: "2024-01-25T18:00:00",
      location: "Sportovní hala Opava",
      description: "Důležitý zápas o udržení se v nejvyšší soutěži."
    },
    {
      eventId: 2,
      title: "Trénink mládeže",
      dateTime: "2024-01-22T17:00:00",
      location: "Tréninková hala",
      description: "Pravidelný trénink pro mladé hráče."
    },
    {
      eventId: 3,
      title: "Turnaj veteránů",
      dateTime: "2024-01-28T10:00:00",
      location: "Sportovní centrum",
      description: "Tradiční turnaj pro hráče nad 40 let."
    }
  ])

  const [sponsors] = useState([
    {
      sponsorId: 1,
      name: "Opavská spořitelna",
      logoUrl: "/sponsors/sporitelna.jpg",
      websiteUrl: "https://opavskasporitelna.cz",
      description: "Hlavní partner klubu poskytující finanční podporu.",
      tierLevel: "premium"
    },
    {
      sponsorId: 2,
      name: "Sport Shop Opava",
      logoUrl: "/sponsors/sport-shop.jpg",
      websiteUrl: "https://sportshopopava.cz",
      description: "Sportovní vybavení a oblečení pro naše hráče.",
      tierLevel: "basic"
    }
  ])

  const [fanInteractions, setFanInteractions] = useState([
    {
      interactionId: 1,
      type: "poll",
      content: "Který hráč byl podle vás nejlepší v posledním zápase?",
      timestamp: "2024-01-15T20:00:00",
      options: ["Jan Novák", "Petr Svoboda", "Tomáš Černý"],
      votes: [15, 8, 3]
    },
    {
      interactionId: 2,
      type: "photo",
      content: "Zákulisí před důležitým zápasem",
      timestamp: "2024-01-14T16:30:00",
      imageUrl: "/fan-feed/backstage.jpg"
    }
  ])

  const addFanInteraction = (interaction) => {
    setFanInteractions(prev => [interaction, ...prev])
  }

  return (
    <ClubContext.Provider value={{
      club,
      players,
      news,
      events,
      sponsors,
      fanInteractions,
      addFanInteraction
    }}>
      {children}
    </ClubContext.Provider>
  )
}