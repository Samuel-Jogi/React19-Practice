import React from 'react'
import { ActionButton } from './ActionButton'

export const Subscribe = () => {
    const handleSubscribe = () => {
        alert("New user subscribed")
    }
  return (
    <div>
        <h2>Subscriber</h2>
        <ActionButton text="subscribe"  func={handleSubscribe}/>
    </div>
  )
}
