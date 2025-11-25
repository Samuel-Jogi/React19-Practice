import React from 'react'

export const ActionButton = ({text, func}) => {
  return (
    <div>
        <button onClick={func}>{text}</button>
    </div>
  )
}
