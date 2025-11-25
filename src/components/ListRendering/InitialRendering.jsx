import React from 'react'
import {v4 as uuid} from 'uuid'

export const InitialRendering = () => {
    const products = [
        {
            id:1,
            item:"Mobile",
            price:299,
        },
             {
            id:2,
            item:"Laptop",
            price:399,
        },

             {
            id:3,
            item:"Tablet",
            price:499,
        },
             {
            id:4,
            item:"TV",
            price:599,
        },
             {
            id:5,
            item:"Glasses",
            price:199,
        },
             {
            id:6,
            item:"System",
            price:799,
        },
    ]

    
    const productElements =   products.filter((item) => item.price > 300).map((item) =>{
                return(
                    <div key={uuid()}>
                    <p>{item.item}</p>
                    <p>{item.price}</p>
                    </div>
                )
            })
    console.log(productElements)
  return (
    <div>
        {
            productElements
        }
    </div>
  )
}
