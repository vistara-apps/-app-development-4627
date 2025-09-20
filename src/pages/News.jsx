import React from 'react'
import { useClub } from '../context/ClubContext'
import Card from '../components/Card'

const News = () => {
  const { news } = useClub()
  
  return (
    <div className="section-padding animate-fade-in">
      <div className="container">
        <h1 className="text-4xl font-bold text-textPrimary mb-8">Novinky klubu</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((article) => (
            <Card key={article.newsItemId} variant="news">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <span className="text-textSecondary">Foto není k dispozici</span>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-semibold text-textPrimary mb-3">
                  {article.title}
                </h2>
                <p className="text-textSecondary mb-4 leading-relaxed">
                  {article.content}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-textSecondary">
                    {new Date(article.publishDate).toLocaleDateString('cs-CZ')}
                  </span>
                  <span className="text-accent text-sm font-medium">
                    Číst více →
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default News