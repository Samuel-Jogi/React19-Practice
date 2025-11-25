import { useState } from 'react'
import { Welcome } from './components/Welcome'
import { Details } from './components/Details'
import { DefaultProps } from './components/DefaultProps'
import { RestOperator } from './components/RestOperator'
import { CardWrapper } from './components/CardWrapper'
import { IfElse } from './components/conditionalRenderingComponents/IfElse'
import { TernaryOperator } from './components/conditionalRenderingComponents/TernaryOperator'
import { ConditionalRendering } from './components/conditionalRenderingComponents/ConditionalRendering'
import { RoleBasedRendering } from './components/conditionalRenderingComponents/RoleBasedRendering'
import { InitialRendering } from './components/ListRendering/InitialRendering'
import { Todo } from './TODO/Todo'
import { EventHandler } from './components/EventHandling/EventHandler'
import { NewMessage } from './components/EventHandling/NewMessage'
import { Subscribe } from './components/EventHandling/Subscribe'
import { MenuItem } from './components/EventHandling/MenuItem'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const details = {
    id:2204967,
    price:27000,
    name : "Samuel",
    Surname:'Jogi',
  }

  const companyDetails = {
    company : "Infosys",
    City : "Mumbai",
    State: "Andhra",
  }

  const handleOrder=(itemName, itemPrice) =>{
    console.log(`you ordered ${itemName} with ${itemPrice}`)
  }


  return (
    <>
        <h2>Hi Samuel Jogi</h2>
        <MenuItem name="Biryani" price={22100} onOrder={handleOrder}/>
        <NewMessage />
        <Subscribe />
        <EventHandler text="Down arrow"/>
        <EventHandler text="BookMark"/>
        <Todo />
        <InitialRendering />
        <RoleBasedRendering name="deepu" role="Admin"/>
        <RoleBasedRendering name="samu" role="Employee" />
        <RoleBasedRendering name="meenu" role="security" />
        <ConditionalRendering isOnline={true} name="kalpana"/>
        <TernaryOperator name="Rashmi"  isOnline={true}/>
          <TernaryOperator name="Johnson"  isOnline={false}/>
        <IfElse name="Samuel" isOnline={false} status="offline"/>
        <CardWrapper title="Wrapping the elements">
          <p>This is wrapper element</p>
          <p>This is second one </p>
          {/* we can pass the wrapper elements or nested elements or nested data from here  */}
        </CardWrapper>
        <Welcome />
        <RestOperator id={1542} name="Samue" gender="male"/>
        <DefaultProps companyDetails = {companyDetails}/>
        <DefaultProps />
        <Details details={details}/>
    </>
  )
}

export default App
