import Abouts from './Components/About/Abouts'
import LetsConnect from './Components/Connects/LetsConnect'
import Educations from './Components/Education/Educations'
import Header1 from './Components/Header1'
import Herocontainer1 from './Components/Hero/Herocontainer1'
import QuickSection1 from './Components/Hero/Highlights/QuickSection1'
import ProjectsSection from './Components/Projects/ProjectsSection'
import SkillsSection1 from './Components/Skills/SkillsSection1'


const App = () => {
  return (
    <div style={{backgroundColor:'#e6e1e1'}}>
      <Header1 />
      <Herocontainer1 />
      <QuickSection1 />
      <SkillsSection1 />
      <ProjectsSection />
      <Educations />
      <LetsConnect />
      <Abouts />
    </div>
  )
}




export default App
