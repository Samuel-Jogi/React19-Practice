import React from 'react'

export const TernaryOperator = ({name,  isOnline}) => {
  return (
    <div>
        <p>{name}</p>
        <p>{isOnline ? "Avialable for chat" : "Not availabel for chat"}</p>
        <p>{isOnline ? "Online" : "Offline"}</p>
    </div>
  )
}
