import Projectgroup from './Projectgroup'
import './ProjectSection.css'
import portfolio from "../../assets/portfolio.png";
import photo from "../../assets/photegallery.png";
import noteapp from "../../assets/noteapp.png";


const ProjectsSection = () => {

  const project = [
    {
      id: 1,
      title: "Student Management System",
      description:
        "A web-based application designed to manage student records, courses, attendance, and academic information efficiently.",
      icon: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d",
      skills: ["Python", "Django", "MySQL"],
      livelink: "#",
      gitlink: "#",
    },
    {
      id: 2,
      title: "Personal Portfolio Website",
      description:
        "A modern and responsive portfolio website showcasing personal skills, projects, experience, and achievements.",
      icon: portfolio,
      skills: ["React", "JavaScript", "CSS"],
      livelink: "https://ashutoshpal-dfa127.netlify.app/",
      gitlink: "https://github.com/AshutoshPal9161/portfolio-ashutosh-pal.git",
    },
    {
      id: 3,
      title: "E-Commerce Platform",
      description:
        "A full-stack online shopping platform where users can browse products, manage their cart, and place orders.",
      icon: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
      skills: ["React", "Python", "MySQL"],
      livelink: "#",
      gitlink: "https://github.com/AshutoshPal9161/Ecommerce-applications.git",
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description:
        "A responsive weather application that displays current weather conditions, temperature, humidity, and forecasts.",
      icon: "https://images.unsplash.com/photo-1534088568595-a066f410bcda",
      skills: ["JavaScript", "API", "HTML", "CSS"],
      livelink: "#",
      gitlink: "#",
    },
    {
      id: 5,
      title: "Note App",
      description:
        "A simple and responsive note-taking application that allows users to create, edit, delete, and manage their notes efficiently.",
      icon: noteapp,
      skills: ["HTML", "CSS", "JavaScript", "Local Storage"],
      livelink: "https://noteapp-e35.netlify.app/",
      gitlink: "https://github.com/AshutoshPal9161/NoteApp-with-Reactjs.git"
    },
    {
      id: 6,
      title: "Photo Gallery",
      description:
        "A responsive photo gallery website where users can browse, view, and explore images in a clean and visually appealing layout.",
      icon: photo,
      skills: ["HTML", "CSS", "JavaScript"],
      livelink: "https://ashucollegetip.netlify.app/",
      gitlink: "https://github.com/AshutoshPal9161/Photogallery.git"
    },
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