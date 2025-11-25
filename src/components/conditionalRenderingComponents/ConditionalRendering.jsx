import React from 'react'

export const ConditionalRendering = ({name, isOnline}) => {
  return (
    <div>
        {isOnline && <span> Yes {name} in online</span>}
    </div>
  )
}
