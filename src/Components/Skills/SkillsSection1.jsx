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
    skillLinks: ['https://www.w3schools.com/python/default.asp', 'https://www.w3schools.com/java/default.asp', 'https://www.w3schools.com/c/default.asp', 'https://www.w3schools.com/cpp/default.asp', 'https://www.w3schools.com/js/default.asp'],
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
    skillLinks: ['https://www.w3schools.com/html/default.asp', 'https://www.w3schools.com/css/default.asp', 'https://getbootstrap.com/docs/5.0/getting-started/introduction/', 'https://tailwindcss.com/docs/installation', 'https://reactjs.org/docs/getting-started.html', 'https://restfulapi.net/'],
  },
  {
    id: 3,
    title: "Database",
    icon: 'https://images.icon-icons.com/1502/PNG/512/officedatabase_103574.png',
    skills: ["MySQL", "SQLite"],
    skillLinks: ['https://www.w3schools.com/mysql/default.asp', 'https://www.geeksforgeeks.org/sql/introduction-to-sqlite/'],
  },
  {
    id: 4,
    title: "Tools",
    icon: 'https://www.clipartmax.com/png/middle/42-429549_tools-hammer-wrench-blue-silhouette-tools-hammer-and-spanner-symbol.png',
    skills: ["Git", "GitHub", "VS Code"],
    skillLinks: ['https://www.w3schools.com/git/default.asp', 'https://www.geeksforgeeks.org/git/introduction-to-github/', 'https://en.wikipedia.org/wiki/Visual_Studio_Code'],
  },
  {
    id: 5,
    title: "Current Learning",
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcgPBb8L_tQ8KZKEFXmR-I9Br-i0fuoOXEcEgSEVEmN46cL72hwqREyWw&s=10',
    skills: ["Next.js", "TypeScript", "AWS", "System Design"],
    skillLinks: ['https://www.geeksforgeeks.org/nextjs/nextjs-tutorial/', 'https://www.w3schools.com/typescript/typescript_intro.php', 'https://www.w3schools.com/aws/index.php', 'https://www.geeksforgeeks.org/system-design/system-design-tutorial/'],
  },
];


  return (
    <>
    <div className="skil-section" id='skill'>
          <h2>My Skills</h2>
        <div className="skill-group">

            {skillsContainer.map((item) => (
                   <Skillgroup
                     key={item.id}
                     title={item.title}
                     imageUrl={item.icon}
                     skills={item.skills}
                     skillLinks={item.skillLinks}
                   />
                 ))}

            {/* <Skillgroup /> */}
            
            
        </div>
         
    </div>
    </>
  )
}

export default SkillsSection1