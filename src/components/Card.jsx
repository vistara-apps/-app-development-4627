import React from 'react'

const Card = ({ children, variant = 'default', className = '' }) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card overflow-hidden animate-fade-in'
  
  const variants = {
    default: '',
    news: 'hover:shadow-modal transition-shadow duration-300',
    player: 'text-center',
    sponsor: 'p-6 border border-gray-700'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <div className={classes}>
      {children}
    </div>
  )
}

export default Card