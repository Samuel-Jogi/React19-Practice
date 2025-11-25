import React from 'react'

export const CardWrapper = ({title, children}) => {
  return (
    <div>
        <h3>{title}</h3>
        <div>Nested one will come here {children}</div>
        {/* 
        we can receive the wrapper elements here
         */}
    </div>
  )
}
