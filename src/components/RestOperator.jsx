import React from 'react'

export const RestOperator = ({id, ...rest}) => {
    console.log(rest)
  return (
    <div>
        <h3>User {id}</h3>
        <h4>{JSON.stringify(rest)}</h4>

        {/* 
        using Json.stringfy we can show remaining key value pairs  */}
        {/* or */}
        {/* 
        or Using Object.entries(rest).map() => {
        we can dispaly the values} */}

    </div>
  )
}
