import React from 'react'

export const RoleBasedRendering = ({role, name}) => {
    let authority;
    if(role === "Admin"){
        authority  = "can do anything";
    }
    else if(role === "Employee"){
        authority = "Can do few things only"
    }
  return (
    <div>
        <p>{name}</p>
        <p>{authority} as she is an {role}</p>
    </div>
  )
}
