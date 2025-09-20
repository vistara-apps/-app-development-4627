import React, { useState } from 'react'
import { CheckCircle, Users, Calendar, Trophy } from 'lucide-react'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

const JoinUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    experience: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  
  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }))
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would send data to a backend
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
  }
  
  if (isSubmitted) {
    return (
      <div className="section-padding animate-fade-in">
        <div className="container max-w-2xl">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-accent mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-textPrimary mb-4">
              Děkujeme za váš zájem!
            </h1>
            <p className="text-textSecondary mb-8">
              Vaše přihláška byla úspěšně odeslána. Brzy vás budeme kontaktovat 
              s dalšími informacemi o tréninku a členství v klubu.
            </p>
            <Button onClick={() => setIsSubmitted(false)}>
              Odeslat další přihlášku
            </Button>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="section-padding animate-fade-in">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-textPrimary mb-4">
            Přidej se k nám!
          </h1>
          <p className="text-xl text-textSecondary">
            Staň se součástí Nohejbal Klub Opava a rozviň svůj talent
          </p>
        </div>
        
        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card>
            <div className="p-6 text-center">
              <Users className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-textPrimary mb-2">
                Skvělá komunita
              </h3>
              <p className="text-textSecondary">
                Přidej se k více než 50 aktivním členům všech věkových kategorií
              </p>
            </div>
          </Card>
          
          <Card>
            <div className="p-6 text-center">
              <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-textPrimary mb-2">
                Pravidelné tréninky
              </h3>
              <p className="text-textSecondary">
                3x týdně kvalitní tréninky s profesionálními trenéry
              </p>
            </div>
          </Card>
          
          <Card>
            <div className="p-6 text-center">
              <Trophy className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-textPrimary mb-2">
                Soutěže
              </h3>
              <p className="text-textSecondary">
                Účast v krajských i celostátních soutěžích
              </p>
            </div>
          </Card>
        </div>
        
        {/* Application Form */}
        <Card>
          <div className="p-8">
            <h2 className="text-2xl font-semibold text-textPrimary mb-6">
              Přihláška do klubu
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Jméno a příjmení"
                  placeholder="Jan Novák"
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  required
                />
                
                <Input
                  type="email"
                  label="E-mail"
                  placeholder="jan.novak@email.cz"
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  required
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  type="tel"
                  label="Telefon"
                  placeholder="+420 xxx xxx xxx"
                  value={formData.phone}
                  onChange={handleInputChange('phone')}
                  required
                />
                
                <Input
                  type="number"
                  label="Věk"
                  placeholder="25"
                  value={formData.age}
                  onChange={handleInputChange('age')}
                  required
                />
              </div>
              
              <Input
                label="Zkušenosti s nohejbalem"
                placeholder="Začátečník / Pokročilý / Zkušený hráč"
                value={formData.experience}
                onChange={handleInputChange('experience')}
                required
              />
              
              <Input
                type="textarea"
                label="Zpráva (volitelné)"
                placeholder="Něco o sobě, motivace, dotazy..."
                value={formData.message}
                onChange={handleInputChange('message')}
              />
              
              <div className="bg-surface/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-textPrimary mb-4">
                  Členské poplatky
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-textSecondary">
                  <div>
                    <span className="font-medium">Dospělí:</span> 500 Kč/měsíc
                  </div>
                  <div>
                    <span className="font-medium">Mládež do 18 let:</span> 300 Kč/měsíc
                  </div>
                  <div>
                    <span className="font-medium">Studenti:</span> 400 Kč/měsíc
                  </div>
                  <div>
                    <span className="font-medium">Rodinné členství:</span> 1200 Kč/měsíc
                  </div>
                </div>
              </div>
              
              <Button type="submit" className="w-full" size="lg">
                Odeslat přihlášku
              </Button>
            </form>
          </div>
        </Card>
        
        {/* Contact Info */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-semibold text-textPrimary mb-4">
            Máte otázky?
          </h2>
          <p className="text-textSecondary mb-4">
            Kontaktujte nás přímo nebo přijďte na jeden z našich tréninků
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:info@nohejbalopava.cz"
              className="text-accent hover:text-green-400 transition-colors"
            >
              info@nohejbalopava.cz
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
      </div>
    </div>
  )
}

export default JoinUs