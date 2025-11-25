import React from 'react'

export const MenuItem = ({name, price, onOrder}) => {

  return (
    <div>
        <button onClick={()=>onOrder(name, price)}>send</button>
        {/* 
            Try to make reusable component here by passing function as a prop 
        */}
    </div>
  )
}
