import React from 'react'

export const IfElse = ({name, isOnline, status}) => {
    if(isOnline){
          return (
    <div>
        <p>{name}</p> is in <p>{status}</p> and available for chat
        </div>
  )
    }
    {
        return(
            <div>
               <p>{name}</p> is in <p>{status}</p> and not available for chat
        </div>
        )
    }

}
