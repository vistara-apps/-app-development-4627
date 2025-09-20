import React, { useState } from 'react'
import Button from './Button'

const Poll = ({ poll, onVote }) => {
  const [selectedOption, setSelectedOption] = useState(null)
  const [hasVoted, setHasVoted] = useState(false)
  
  const totalVotes = poll.votes ? poll.votes.reduce((sum, votes) => sum + votes, 0) : 0
  
  const handleVote = () => {
    if (selectedOption !== null && !hasVoted) {
      onVote(poll.interactionId, selectedOption)
      setHasVoted(true)
    }
  }
  
  return (
    <div className="bg-surface rounded-lg p-6">
      <h3 className="text-lg font-semibold text-textPrimary mb-4">{poll.content}</h3>
      
      <div className="space-y-3">
        {poll.options?.map((option, index) => {
          const votes = poll.votes ? poll.votes[index] : 0
          const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0
          
          return (
            <div key={index} className="space-y-2">
              <div 
                className={`flex items-center p-3 rounded-md cursor-pointer transition-colors ${
                  selectedOption === index 
                    ? 'bg-primary/20 border border-primary' 
                    : 'bg-bg hover:bg-gray-700'
                } ${hasVoted ? 'cursor-default' : ''}`}
                onClick={() => !hasVoted && setSelectedOption(index)}
              >
                <input
                  type="radio"
                  checked={selectedOption === index}
                  onChange={() => !hasVoted && setSelectedOption(index)}
                  className="mr-3"
                  disabled={hasVoted}
                />
                <span className="text-textPrimary flex-1">{option}</span>
                {hasVoted && (
                  <span className="text-textSecondary text-sm">
                    {votes} ({percentage}%)
                  </span>
                )}
              </div>
              
              {hasVoted && (
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      {!hasVoted && (
        <div className="mt-4">
          <Button 
            onClick={handleVote} 
            disabled={selectedOption === null}
            className="w-full"
          >
            Hlasovat
          </Button>
        </div>
      )}
      
      {hasVoted && (
        <p className="text-textSecondary text-sm mt-4">
          Děkujeme za váš hlas! Celkem hlasů: {totalVotes}
        </p>
      )}
    </div>
  )
}

export default Poll