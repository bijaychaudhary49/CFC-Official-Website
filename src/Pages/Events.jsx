import React from 'react'
import Banner from '../Components/UI/Banner'
import CurrentEvent from '../Components/PageComponents/Events/CurrentEvent'
import Event from '../Components/PageComponents/Events/Event'

function Events() {
  return (
    <div>
      <Banner/>
      <CurrentEvent/>
      <Event/>
    </div>
  )
}

export default Events
