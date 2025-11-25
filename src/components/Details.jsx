import React from 'react'

export const Details = (props) => {
    console.log(props)
    const {id, price, name, Surname} = props.details;
  return (
    <div>
        <p>{id}</p>
        <p>{price}</p>
        <p>{name}</p>
        <p>{Surname}</p>
        <h2>Yes am up</h2>
    </div>
  )
}
