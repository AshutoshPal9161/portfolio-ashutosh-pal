import Projectgroup from './Projectgroup'
import './ProjectSection.css'
import portfolio from "../../assets/portfolio.png";


const ProjectsSection = () => {

  const project = [
  {
    id: 1,
    title: "Student Management System",
    description:
      "A web-based application designed to manage student records, courses, attendance, and academic information efficiently.",
    icon: portfolio,
    skills: ["Python", "Django", "MySQL"],
    livelink: "#",
    gitlink: "#",
  },
  {
    id: 2,
    title: "Personal Portfolio Website",
    description:
      "A modern and responsive portfolio website showcasing personal skills, projects, experience, and achievements.",
    icon: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d",
    skills: ["React", "JavaScript", "CSS"],
    livelink: "#",
    gitlink: "#",
  },
  {
    id: 3,
    title: "E-Commerce Platform",
    description:
      "A full-stack online shopping platform where users can browse products, manage their cart, and place orders.",
    icon: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    skills: ["React", "Node.js", "MongoDB"],
    livelink: "#",
    gitlink: "#",
  },
  // {
  //   id: 4,
  //   title: "Weather Dashboard",
  //   description:
  //     "A responsive weather application that displays current weather conditions, temperature, humidity, and forecasts.",
  //   icon: "https://images.unsplash.com/photo-1534088568595-a066f410bcda",
  //   skills: ["JavaScript", "API", "HTML", "CSS"],
  //   livelink: "#",
  //   gitlink: "#",
  // },
  // {
  //   id: 5,
  //   title: "Task Management App",
  //   description:
  //     "A productivity application for creating, updating, completing, and organizing daily tasks efficiently.",
  //   icon: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b",
  //   skills: ["React", "JavaScript", "CSS"],
  //   livelink: "#",
  //   gitlink: "#",
  // },
  // {
  //   id: 6,
  //   title: "Blog Management System",
  //   description:
  //     "A blogging platform that allows users to create, edit, publish, and manage articles through a simple interface.",
  //   icon: "https://images.unsplash.com/photo-1499750310107-5fef28a66643",
  //   skills: ["React", "Node.js", "MongoDB"],
  //   livelink: "#",
  //   gitlink: "#",
  // },
];


  return (
    <>
      <div className='project-container' id='project'>

        <div className="top">
          <h2>Featured Projects</h2>
          <span>View All Projects &rarr; </span>
        </div>

        <div className='project-section'>
          {project.map((item) => (
            <Projectgroup
              key={item.id}
              title={item.title}
              description={item.description}
              icon={item.icon}
              skills={item.skills}
            />

          ))}

        </div>

      </div>
    </>
  )
}

export default ProjectsSection