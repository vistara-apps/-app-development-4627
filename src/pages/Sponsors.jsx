import React, { useState } from 'react'
import { useClub } from '../context/ClubContext'
import { Star, Check, ArrowRight, Globe } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'

const Sponsors = () => {
  const { sponsors } = useClub()
  const [selectedTier, setSelectedTier] = useState(null)
  const [showPayment, setShowPayment] = useState(false)
  
  const sponsorshipTiers = [
    {
      id: 'basic',
      name: 'Základní partner',
      price: '$50',
      period: 'měsíčně',
      features: [
        'Logo na webových stránkách',
        'Zmínka v newsletteru',
        'Logo na dresech (malé)',
        'Základní analytics'
      ],
      color: 'primary'
    },
    {
      id: 'premium',
      name: 'Prémiový partner',
      price: '$150',
      period: 'měsíčně',
      features: [
        'Všechny výhody základního',
        'Velké logo na hlavní stránce',
        'Exkluzivní články o partnerovi',
        'Logo na dresech (velké)',
        'Vlastní sekce pro nabídky',
        'Pokročilé analytics',
        'Prioritní zákaznická podpora'
      ],
      color: 'accent',
      popular: true
    }
  ]
  
  const handleSubscribe = (tierId) => {
    setSelectedTier(tierId)
    setShowPayment(true)
    // In a real app, this would redirect to Stripe Checkout
    alert(`Přesměrování na platební bránu pro ${tierId} tarif`)
  }
  
  return (
    <div className="section-padding animate-fade-in">
      <div className="container max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-textPrimary mb-4">
            Sponzorství & Partnerství
          </h1>
          <p className="text-xl text-textSecondary">
            Podpořte nohejbal v Opavě a získejte přístup k naší fanouškovské základně
          </p>
        </div>
        
        {/* Current Sponsors */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-textPrimary mb-8 text-center">
            Naši současní partneři
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {sponsors.map((sponsor) => (
              <Card key={sponsor.sponsorId} variant="sponsor">
                <div className="flex items-center space-x-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
                    <span className="text-textSecondary text-sm">Logo</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-textPrimary mb-2">
                      {sponsor.name}
                    </h3>
                    <p className="text-textSecondary mb-3">
                      {sponsor.description}
                    </p>
                    <div className="flex items-center">
                      <Globe className="w-4 h-4 text-accent mr-2" />
                      <a 
                        href={sponsor.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-green-400 transition-colors"
                      >
                        Navštívit web
                      </a>
                    </div>
                  </div>
                  <div className="text-right">
                    {sponsor.tierLevel === 'premium' && (
                      <div className="flex items-center text-accent mb-2">
                        <Star className="w-4 h-4 mr-1" />
                        <span className="text-sm font-medium">Prémiový</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Sponsorship Benefits */}
        <section className="mb-16 bg-surface/30 rounded-xl p-8">
          <h2 className="text-3xl font-semibold text-textPrimary mb-8 text-center">
            Proč se stát naším partnerem?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">50+</span>
              </div>
              <h3 className="text-lg font-semibold text-textPrimary mb-2">
                Aktivní členové
              </h3>
              <p className="text-textSecondary">
                Přímý přístup k angažované komunitě sportovců
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-bg font-bold text-xl">1K+</span>
              </div>
              <h3 className="text-lg font-semibold text-textPrimary mb-2">
                Měsíční návštěvy
              </h3>
              <p className="text-textSecondary">
                Rostoucí počet návštěvníků webových stránek
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">15+</span>
              </div>
              <h3 className="text-lg font-semibold text-textPrimary mb-2">
                Let tradice
              </h3>
              <p className="text-textSecondary">
                Dlouhodobá stabilita a důvěryhodnost klubu
              </p>
            </div>
          </div>
        </section>
        
        {/* Pricing Tiers */}
        <section>
          <h2 className="text-3xl font-semibold text-textPrimary mb-8 text-center">
            Sponzorské balíčky
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {sponsorshipTiers.map((tier) => (
              <Card 
                key={tier.id} 
                className={`relative ${tier.popular ? 'ring-2 ring-accent' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-bg px-4 py-1 rounded-full text-sm font-medium">
                      Nejpopulárnější
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-textPrimary mb-2">
                      {tier.name}
                    </h3>
                    <div className="flex items-center justify-center">
                      <span className="text-4xl font-bold text-textPrimary">
                        {tier.price}
                      </span>
                      <span className="text-textSecondary ml-2">
                        /{tier.period}
                      </span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                        <span className="text-textSecondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    variant={tier.color}
                    className="w-full"
                    onClick={() => handleSubscribe(tier.id)}
                  >
                    Vybrat balíček
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Custom Sponsorship */}
        <section className="mt-16 text-center">
          <Card>
            <div className="p-8">
              <h2 className="text-2xl font-semibold text-textPrimary mb-4">
                Potřebujete individuální řešení?
              </h2>
              <p className="text-textSecondary mb-6">
                Kontaktujte nás pro vytvoření sponzorského balíčku na míru vašim potřebám
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:sponzoring@nohejbalopava.cz"
                  className="text-accent hover:text-green-400 transition-colors"
                >
                  sponzoring@nohejbalopava.cz
                </a>
                <span className="text-textSecondary hidden sm:block">|</span>
                <a 
                  href="tel:+420123456789"
                  className="text-accent hover:text-green-400 transition-colors"
                >
                  +420 123 456 789
                </a>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}

export default Sponsors