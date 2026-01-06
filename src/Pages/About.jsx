import React from 'react'
import Banner from '../Components/UI/Banner'
import AboutSection from '../Components/PageComponents/About/AboutSection'
import OurObjectives from '../Components/PageComponents/About/OurObjectives'
import Mission from '../Components/PageComponents/About/Mission'
import OurValues from '../Components/PageComponents/About/OurValues'

function About() {
  return (
    <div >
     <Banner/>
     <div className='max-w-7xl mx-auto px-5'>
     <AboutSection/>
     </div>
     <OurObjectives/>
     <Mission/>
     <OurValues/>
    </div>
  )
}

export default About
