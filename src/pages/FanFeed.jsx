import React, { useState } from 'react'
import { useClub } from '../context/ClubContext'
import { Heart, MessageCircle, Share2, Camera } from 'lucide-react'
import Card from '../components/Card'
import Poll from '../components/Poll'
import Button from '../components/Button'

const FanFeed = () => {
  const { fanInteractions, addFanInteraction } = useClub()
  const [newPost, setNewPost] = useState('')
  
  const handleVote = (pollId, optionIndex) => {
    // In a real app, this would update the poll data
    console.log(`Voted for option ${optionIndex} in poll ${pollId}`)
  }
  
  const handleAddPost = () => {
    if (newPost.trim()) {
      const interaction = {
        interactionId: Date.now(),
        type: 'post',
        content: newPost,
        timestamp: new Date().toISOString()
      }
      addFanInteraction(interaction)
      setNewPost('')
    }
  }
  
  return (
    <div className="section-padding animate-fade-in">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold text-textPrimary mb-8">Fan Zone</h1>
        
        {/* Create Post */}
        <Card className="mb-8">
          <div className="p-6">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Sdílej své myšlenky s ostatními fanoušky..."
              rows={3}
              className="w-full bg-bg border border-gray-600 rounded-md p-3 text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <div className="flex justify-between items-center mt-4">
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm">
                  <Camera className="w-4 h-4 mr-2" />
                  Foto
                </Button>
              </div>
              <Button onClick={handleAddPost} disabled={!newPost.trim()}>
                Sdílet
              </Button>
            </div>
          </div>
        </Card>
        
        {/* Fan Interactions Feed */}
        <div className="space-y-6">
          {fanInteractions.map((interaction) => (
            <div key={interaction.interactionId}>
              {interaction.type === 'poll' ? (
                <Poll poll={interaction} onVote={handleVote} />
              ) : interaction.type === 'photo' ? (
                <Card>
                  <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-textSecondary">Foto: {interaction.content}</span>
                  </div>
                  <div className="p-6">
                    <p className="text-textPrimary mb-4">{interaction.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4">
                        <button className="flex items-center text-textSecondary hover:text-red-500 transition-colors">
                          <Heart className="w-5 h-5 mr-1" />
                          <span>12</span>
                        </button>
                        <button className="flex items-center text-textSecondary hover:text-primary transition-colors">
                          <MessageCircle className="w-5 h-5 mr-1" />
                          <span>3</span>
                        </button>
                        <button className="flex items-center text-textSecondary hover:text-accent transition-colors">
                          <Share2 className="w-5 h-5 mr-1" />
                          <span>Sdílet</span>
                        </button>
                      </div>
                      <span className="text-textSecondary text-sm">
                        {new Date(interaction.timestamp).toLocaleString('cs-CZ')}
                      </span>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card>
                  <div className="p-6">
                    <p className="text-textPrimary mb-4">{interaction.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4">
                        <button className="flex items-center text-textSecondary hover:text-red-500 transition-colors">
                          <Heart className="w-5 h-5 mr-1" />
                          <span>5</span>
                        </button>
                        <button className="flex items-center text-textSecondary hover:text-primary transition-colors">
                          <MessageCircle className="w-5 h-5 mr-1" />
                          <span>2</span>
                        </button>
                        <button className="flex items-center text-textSecondary hover:text-accent transition-colors">
                          <Share2 className="w-5 h-5 mr-1" />
                          <span>Sdílet</span>
                        </button>
                      </div>
                      <span className="text-textSecondary text-sm">
                        {new Date(interaction.timestamp).toLocaleString('cs-CZ')}
                      </span>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          ))}
        </div>
        
        {/* Q&A Section */}
        <Card className="mt-12">
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-textPrimary mb-4">
              Q&A s trenérem
            </h2>
            <p className="text-textSecondary mb-4">
              Máte otázky pro náš trenérský tým? Pošlete je zde a dostanete odpověď!
            </p>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Vaše otázka..."
                className="flex-1 px-3 py-2 bg-bg border border-gray-600 rounded-md text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button>
                Odeslat otázku
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default FanFeed