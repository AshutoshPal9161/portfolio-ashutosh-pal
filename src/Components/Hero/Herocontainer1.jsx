import React from 'react'
import './HeroContainer1.css'
import ChildheroLeft from './ChildheroLeft'
import ChildheroRight from './ChildheroRight'
import QuickSection1 from './Highlights/QuickSection1'

const Herocontainer1 = () => {
  return (
    <div className='parent-container' id='home'>
      <ChildheroLeft />
      <ChildheroRight />
    </div>
  )
}

export default Herocontainer1