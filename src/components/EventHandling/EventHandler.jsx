import React from 'react'

export const EventHandler = ({text}) => {
    const handleClick = () => {
        console.log(`HEY Samuel you clicked ${text} button`)
    }
  return (
    <div>
        <button onClick={handleClick}>{text}</button>
    </div>
  )
}
