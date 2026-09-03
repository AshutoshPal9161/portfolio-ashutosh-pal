import Projectgroup from './Projectgroup'
import './ProjectSection.css'

const ProjectsSection = () => {

  const project = [
    {
      id: 1,
      title: "Student Management System",
      description: "Python + MySQL applications for managing student records efficiently",
      icon: "https://wpschoolpress.com/wp-content/uploads/2019/05/StudentListing.png",
      skills: ["Python", "Django", "JavaScript"],
    },
    {
      id: 2,
      title: "Personal Portfolio Website",
      description: "A responsive portfolio website showcasing my skills and projects",
      icon: 'https://codehalweb.com/wp-content/uploads/2023/05/thumbnail-1024x576.png',
      skills: [
        "HTML",
        "CSS",
        "Bootstrap",
      ],
    },
    {
      id: 3,
      title: "E-commerce Website",
      description: "A full-stack e-commerce platform with a modern UI and seamless user experience",
      icon: 'https://cdn.dribbble.com/userupload/3772713/file/still-fc903bb220a0746203642bc9bce89e08.png?resize=400x0',
      skills: ["MySQL", "SQLite"],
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