import React from 'react'

export const DefaultProps =({companyDetails = {}}) => {
     const {company, City, State} = companyDetails
  return (
    <div>
        <p>{company}</p>
        <p>{City}</p>
        <p>{State}</p>
    </div>
  )
}
