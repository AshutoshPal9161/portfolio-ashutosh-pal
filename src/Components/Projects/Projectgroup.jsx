import './ProjectSection.css'



const Projectgroup = (props) => {
  return (
    <>
        <div className='project'>
          <a href="" className='livelink'>
            <img src={props.icon} alt="project image" />
          </a>

          <div className="description">
            <span>{props.title}</span>
            <p>{props.description}</p>
          </div>

          <div className="skill-box">

            <div className='skill'>
              {props.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>

            <div className='gitlink'>

              <a href="">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/GitHub_Invertocat_Logo.svg/250px-GitHub_Invertocat_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" alt="" />
              </a>

            </div>

          </div>
        </div>

    </>
  )
}

export default Projectgroup