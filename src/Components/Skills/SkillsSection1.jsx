import './Skill.css'
import Skillgroup from './Skillgroup'

import {FaCode,FaGlobe,FaDatabase, FaTools, FaBookOpen,} from "react-icons/fa";

const SkillsSection1 = () => {

 const skillsContainer = [
  {
    id: 1,
    title: "Programming",
    icon: "https://png.pngtree.com/png-vector/20220607/ourmid/pngtree-blue-code-icon-on-white-background-png-image_4855266.png",
    skills: ["Python", "Java", "C", "C++", "JavaScript"],
  },
  {
    id: 2,
    title: "Web Technologies",
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqSxDsY8bgwcGfVEZlzE_ew4IlhkvCrf7m_XflMX8cfieumGwcNI5t8G_4&s=10',
    skills: [
      "HTML",
      "CSS",
      "Bootstrap",
      "Tailwind CSS",
      "React.js",
      "REST API",
    ],
  },
  {
    id: 3,
    title: "Database",
    icon: 'https://images.icon-icons.com/1502/PNG/512/officedatabase_103574.png',
    skills: ["MySQL", "SQLite"],
  },
  {
    id: 4,
    title: "Tools",
    icon: 'https://www.clipartmax.com/png/middle/42-429549_tools-hammer-wrench-blue-silhouette-tools-hammer-and-spanner-symbol.png',
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    id: 5,
    title: "Current Learning",
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcgPBb8L_tQ8KZKEFXmR-I9Br-i0fuoOXEcEgSEVEmN46cL72hwqREyWw&s=10',
    skills: ["Next.js", "TypeScript", "AWS", "System Design"],
  },
];


  return (
    <>
    <div className="skil-section">
          <h2>My Skills</h2>
        <div className="skill-group">

            {skillsContainer.map((item) => (
                   <Skillgroup
                     key={item.id}
                     title={item.title}
                     imageUrl={item.icon}
                     skills={item.skills}
                   />
                 ))}

            {/* <Skillgroup /> */}
            
            
        </div>
         
    </div>
    </>
  )
}

export default SkillsSection1