import React from 'react'
import { ActionButton } from './ActionButton'

export const NewMessage = () => {
    const handleMessage = () => {
        alert('New Message has been sent')
    }
  return (
    <div>
        <h2>New message sending to user</h2>
        <ActionButton text="SendMessage" func={handleMessage}/>
        {/* 
        here we are passing a function as prop so that parent can decide what to happen when clicked on the 
        button that is in the child component. Its like communication from child to parent component
        */}
    </div>
  )
}
