import React from 'react'
import { MenuItem } from './MenuItem'

export const Menu = () => {
    const handleClick=(itemName, itemPrice)=>{
        console.log(`you ordered ${itemName} at ${itemPrice} rupees`)
    }
  return (
    <div>
        <MenuItem name="Biryani" price={1000} onOrder={handleClick}/>
    </div>
  )
}
